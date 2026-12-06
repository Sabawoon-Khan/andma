use laravel::model::model;
use laravel::time::Timestamp;

#[model]
pub struct Announcement {
    pub id: u64,
    pub title: String,
    pub body: String,
    pub audience: String,
    pub created_at: Timestamp,
    pub updated_at: Timestamp,
}
