use laravel::model::model;
use laravel::time::Timestamp;

#[model]
pub struct DisasterReport {
    pub id: u64,
    pub name: String,
    pub phone: String,
    pub email: Option<String>,
    pub province: String,
    pub location: String,
    pub hazard: String,
    pub details: String,
    pub ip_address: Option<String>,
    pub created_at: Timestamp,
    pub updated_at: Timestamp,
}
