use laravel::db::AnyTransaction;

pub async fn migrate(tx: &mut AnyTransaction<'_>) -> laravel::Result<()> {
    tx.schema()
        .create("partners", |table| {
            table.id();
            table.string("slug").unique();
            table.string("name_en");
            table.string("name_dr");
            table.string("name_ps");
            table.string("logo_url");
            table.string("website_url").nullable();
            table.string("focus_en").nullable();
            table.string("focus_dr").nullable();
            table.string("focus_ps").nullable();
            table.text("summary_en").nullable();
            table.text("summary_dr").nullable();
            table.text("summary_ps").nullable();
            table.text("body_en").nullable();
            table.text("body_dr").nullable();
            table.text("body_ps").nullable();
            table.integer("sort_order").default(0);
            table.boolean("published").default(true);
            table.timestamps();

            table.index(["published", "sort_order"]);
        })
        .await
}
