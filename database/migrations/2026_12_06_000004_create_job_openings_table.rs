use laravel::db::AnyTransaction;

pub async fn migrate(tx: &mut AnyTransaction<'_>) -> laravel::Result<()> {
    tx.schema()
        .create("job_openings", |table| {
            table.id();
            table.string("slug").unique();
            table.string("title");
            table.string("department");
            table.string("location");
            table.string("employment_type");
            table.text("description");
            table.text("requirements").nullable();
            table.string("application_email").nullable();
            table.string("application_url").nullable();
            table.date("closes_on").nullable();
            table.boolean("published").default(false);
            table.timestamps();

            table.index(["published", "id"]);
            table.index(["employment_type", "id"]);
        })
        .await
}
