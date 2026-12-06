use laravel::mail::{Address, Message};
use laravel::notification::{self, ReceivesMail};

use crate::models::{ContactMessage, DisasterReport, User, VolunteerApplication};

/// Email recipient for staff notifications (inbox + admin accounts).
#[derive(Clone, Debug, PartialEq, Eq)]
pub struct StaffRecipient {
    pub email: String,
    pub name: String,
}

impl ReceivesMail for StaffRecipient {
    fn mail_address(&self) -> Option<Address> {
        Some(Address::new(&self.email).with_name(&self.name))
    }
}

impl StaffRecipient {
    pub fn inbox() -> Self {
        Self {
            email: "info@andma.gov.af".into(),
            name: "ANDMA".into(),
        }
    }

    pub fn from_user(user: &User) -> Self {
        Self {
            email: user.email.clone(),
            name: user.name.clone(),
        }
    }
}

pub struct ContactMessageReceived {
    pub message: ContactMessage,
}

#[laravel::notification]
impl ContactMessageReceived {
    fn mail(&self, _recipient: &StaffRecipient) -> Message {
        Message::new()
            .subject(format!("ANDMA contact message #{}", self.message.id))
            .reply_to(self.message.email.as_str())
            .text(format!(
                "A new contact message was submitted on the public portal.\n\n\
                 ID: {}\n\
                 Name: {}\n\
                 Email: {}\n\
                 IP: {}\n\n\
                 {}",
                self.message.id,
                self.message.name,
                self.message.email,
                self.message.ip_address.as_deref().unwrap_or("unknown"),
                self.message.message
            ))
    }
}

pub struct DisasterReportReceived {
    pub report: DisasterReport,
}

#[laravel::notification]
impl DisasterReportReceived {
    fn mail(&self, _recipient: &StaffRecipient) -> Message {
        let mut message = Message::new()
            .subject(format!(
                "ANDMA disaster report #{} — {}",
                self.report.id, self.report.hazard
            ))
            .text(format!(
                "A new disaster report was submitted on the public portal.\n\n\
                 ID: {}\n\
                 Name: {}\n\
                 Phone: {}\n\
                 Email: {}\n\
                 Province: {}\n\
                 Location: {}\n\
                 Hazard: {}\n\
                 IP: {}\n\n\
                 {}",
                self.report.id,
                self.report.name,
                self.report.phone,
                self.report.email.as_deref().unwrap_or("(not provided)"),
                self.report.province,
                self.report.location,
                self.report.hazard,
                self.report.ip_address.as_deref().unwrap_or("unknown"),
                self.report.details
            ));

        if let Some(reply) = self.report.email.as_deref() {
            message = message.reply_to(reply);
        }

        message
    }
}

async fn staff_recipients() -> laravel::Result<Vec<StaffRecipient>> {
    let mut recipients = vec![StaffRecipient::inbox()];

    let admins = User::query()
        .filter(User::role.eq("admin"))
        .get()
        .await?;

    for admin in admins {
        if admin.email.eq_ignore_ascii_case(&recipients[0].email) {
            continue;
        }
        recipients.push(StaffRecipient::from_user(&admin));
    }

    Ok(recipients)
}

pub async fn notify_staff_of_contact_message(message: ContactMessage) -> laravel::Result<()> {
    let recipients = staff_recipients().await?;
    // Send immediately so staff are notified even if the queue worker is down.
    notification::to(recipients.as_slice())
        .send(ContactMessageReceived { message })
        .await?;
    Ok(())
}

pub async fn notify_staff_of_disaster_report(report: DisasterReport) -> laravel::Result<()> {
    let recipients = staff_recipients().await?;
    notification::to(recipients.as_slice())
        .send(DisasterReportReceived { report })
        .await?;
    Ok(())
}

pub struct VolunteerApplicationReceived {
    pub application: VolunteerApplication,
}

#[laravel::notification]
impl VolunteerApplicationReceived {
    fn mail(&self, _recipient: &StaffRecipient) -> Message {
        let mut message = Message::new()
            .subject(format!(
                "ANDMA volunteer application #{} — {}",
                self.application.id, self.application.province
            ))
            .text(format!(
                "A new volunteer application was submitted on the public portal.\n\n\
                 ID: {}\n\
                 Name: {}\n\
                 Phone: {}\n\
                 Email: {}\n\
                 Province: {}\n\
                 District: {}\n\
                 Interest: {:?}\n\
                 Availability: {:?}\n\
                 Languages: {}\n\
                 IP: {}\n\n\
                 Experience:\n{}\n\n\
                 Motivation:\n{}",
                self.application.id,
                self.application.name,
                self.application.phone,
                self.application.email.as_deref().unwrap_or("(not provided)"),
                self.application.province,
                self.application.district,
                self.application.interest,
                self.application.availability,
                self.application.languages,
                self.application.ip_address.as_deref().unwrap_or("unknown"),
                self.application
                    .experience
                    .as_deref()
                    .unwrap_or("(not provided)"),
                self.application.motivation
            ));

        if let Some(reply) = self.application.email.as_deref() {
            message = message.reply_to(reply);
        }

        message
    }
}

pub async fn notify_staff_of_volunteer_application(
    application: VolunteerApplication,
) -> laravel::Result<()> {
    let recipients = staff_recipients().await?;
    notification::to(recipients.as_slice())
        .send(VolunteerApplicationReceived { application })
        .await?;
    Ok(())
}
