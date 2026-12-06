use laravel::db::AnyTransaction;

pub async fn migrate(tx: &mut AnyTransaction<'_>) -> laravel::Result<()> {
    tx.schema()
        .create("disaster_publications", |table| {
            table.id();
            table
                .foreign_id("disaster_type_id")
                .constrained()
                .cascade_on_delete();
            table.string("slug").unique();
            table.string("title_en");
            table.string("title_dr");
            table.string("title_ps");
            table.text("summary_en").nullable();
            table.text("summary_dr").nullable();
            table.text("summary_ps").nullable();
            table.string("document_url").nullable();
            table.date("published_on").nullable();
            table.integer("sort_order").default(0);
            table.boolean("published").default(false);
            table.timestamps();

            table.index(["disaster_type_id", "sort_order"]);
            table.index(["published", "disaster_type_id"]);
        })
        .await
}
