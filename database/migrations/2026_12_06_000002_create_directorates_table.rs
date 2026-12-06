use laravel::db::AnyTransaction;

pub async fn migrate(tx: &mut AnyTransaction<'_>) -> laravel::Result<()> {
    tx.schema()
        .create("directorates", |table| {
            table.id();
            table.string("kind");
            table.string("slug").unique();
            table.string("name_en");
            table.string("name_dr");
            table.string("name_ps");
            table.text("summary_en").nullable();
            table.text("summary_dr").nullable();
            table.text("summary_ps").nullable();
            table.string("phone").nullable();
            table.string("email").nullable();
            table.integer("sort_order").default(0);
            table.boolean("published").default(true);
            table.timestamps();

            table.index(["kind", "sort_order"]);
            table.index(["published", "kind", "sort_order"]);
        })
        .await
}
