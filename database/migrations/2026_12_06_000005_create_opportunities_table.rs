use laravel::db::AnyTransaction;

pub async fn migrate(tx: &mut AnyTransaction<'_>) -> laravel::Result<()> {
    tx.schema()
        .create("opportunities", |table| {
            table.id();
            table.string("slug").unique();
            table.string("kind");
            table.string("title");
            table.string("department").nullable();
            table.string("location").nullable();
            table.string("reference_code").nullable();
            table.text("summary").nullable();
            table.text("body");
            table.string("contact_email").nullable();
            table.string("document_url").nullable();
            table.date("closes_on").nullable();
            table.boolean("published").default(false);
            table.timestamps();

            table.index(["published", "id"]);
            table.index(["kind", "id"]);
        })
        .await
}
