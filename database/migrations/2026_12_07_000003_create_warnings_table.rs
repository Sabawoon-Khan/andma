use laravel::db::AnyTransaction;

pub async fn migrate(tx: &mut AnyTransaction<'_>) -> laravel::Result<()> {
    tx.schema()
        .create("warnings", |table| {
            table.id();
            table.string("slug").unique();
            table.string("title");
            table.string("warning_type");
            table.string("severity");
            table.string("status");
            table.date("starts_on").nullable();
            table.date("ends_on").nullable();
            table.text("details");
            table.string("location");
            table.double("latitude");
            table.double("longitude");
            table.timestamps();

            table.index(["status", "id"]);
            table.index(["warning_type", "id"]);
            table.index(["starts_on", "id"]);
        })
        .await
}
