use laravel::db::AnyTransaction;

pub async fn migrate(tx: &mut AnyTransaction<'_>) -> laravel::Result<()> {
    tx.schema()
        .create("site_pages", |table| {
            table.id();
            table.string("slug").unique();
            table.string("title");
            table.text("summary").nullable();
            table.text("body");
            table.integer("sort_order").default(0);
            table.boolean("published").default(false);
            table.timestamps();

            table.index(["published", "sort_order", "id"]);
        })
        .await
}
