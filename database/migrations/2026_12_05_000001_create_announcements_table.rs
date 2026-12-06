use laravel::db::AnyTransaction;

pub async fn migrate(tx: &mut AnyTransaction<'_>) -> laravel::Result<()> {
    tx.schema().create("announcements", |table| {
        table.id();
        table.string("title");
        table.text("body");
        table.string("audience");
        table.timestamps();

        table.index(["audience", "id"]);
    }).await
}
