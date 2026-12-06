use laravel::db::AnyTransaction;

pub async fn migrate(tx: &mut AnyTransaction<'_>) -> laravel::Result<()> {
    tx.schema()
        .create("disaster_types", |table| {
            table.id();
            table.string("slug").unique();
            table.string("code").unique();
            table.string("title_en");
            table.string("title_dr");
            table.string("title_ps");
            table.text("summary_en").nullable();
            table.text("summary_dr").nullable();
            table.text("summary_ps").nullable();
            table.text("body_en").nullable();
            table.text("body_dr").nullable();
            table.text("body_ps").nullable();
            table.text("before_en").nullable();
            table.text("before_dr").nullable();
            table.text("before_ps").nullable();
            table.text("during_en").nullable();
            table.text("during_dr").nullable();
            table.text("during_ps").nullable();
            table.text("after_en").nullable();
            table.text("after_dr").nullable();
            table.text("after_ps").nullable();
            table.string("cover_image").nullable();
            table.string("icon").nullable();
            table.integer("sort_order").default(0);
            table.boolean("published").default(false);
            table.timestamps();

            table.index(["published", "sort_order"]);
        })
        .await
}
