use laravel::db::AnyTransaction;

pub async fn migrate(tx: &mut AnyTransaction<'_>) -> laravel::Result<()> {
    tx.schema()
        .create("gallery_photos", |table| {
            table.id();
            table
                .foreign_id("gallery_album_id")
                .constrained()
                .cascade_on_delete();
            table.string("image_url");
            table.string("caption").nullable();
            table.string("alt_text").nullable();
            table.integer("sort_order").default(0);
            table.boolean("published").default(true);
            table.timestamps();

            table.index(["gallery_album_id", "sort_order"]);
            table.index(["published", "gallery_album_id"]);
        })
        .await
}
