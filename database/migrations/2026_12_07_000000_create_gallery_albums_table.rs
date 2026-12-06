use laravel::db::AnyTransaction;

pub async fn migrate(tx: &mut AnyTransaction<'_>) -> laravel::Result<()> {
    tx.schema()
        .create("gallery_albums", |table| {
            table.id();
            table.string("slug").unique();
            table.string("title");
            table.text("summary").nullable();
            table.string("cover_image").nullable();
            table.integer("sort_order").default(0);
            table.date("published_on").nullable();
            table.boolean("published").default(false);
            table.timestamps();

            table.index(["published", "sort_order"]);
            table.index(["published_on", "id"]);
        })
        .await
}
