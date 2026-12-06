use laravel::db::AnyTransaction;

pub async fn migrate(tx: &mut AnyTransaction<'_>) -> laravel::Result<()> {
    tx.schema()
        .create("leadership_members", |table| {
            table.id();
            table
                .foreign_id("parent_id")
                .nullable()
                .references("leadership_members")
                .null_on_delete();
            table.string("slug").unique();
            table.string("name_en");
            table.string("name_dr");
            table.string("name_ps");
            table.string("title_en");
            table.string("title_dr");
            table.string("title_ps");
            table.string("photo_url").nullable();
            table.text("bio_en").nullable();
            table.text("bio_dr").nullable();
            table.text("bio_ps").nullable();
            table.integer("sort_order").default(0);
            table.boolean("published").default(true);
            table.timestamps();

            table.index(["published", "parent_id", "sort_order"]);
        })
        .await
}
