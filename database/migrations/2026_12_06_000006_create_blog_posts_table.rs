use laravel::db::AnyTransaction;

pub async fn migrate(tx: &mut AnyTransaction<'_>) -> laravel::Result<()> {
    tx.schema()
        .create("blog_posts", |table| {
            table.id();
            table.string("slug").unique();
            table.string("title");
            table.text("summary").nullable();
            table.text("body");
            table.string("cover_image").nullable();
            table.string("author_name").nullable();
            table.string("category").nullable();
            table.date("published_on").nullable();
            table.boolean("published").default(false);
            table.timestamps();

            table.index(["published", "id"]);
            table.index(["published_on", "id"]);
        })
        .await
}
