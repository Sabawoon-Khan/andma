use laravel::db::AnyTransaction;

pub async fn migrate(tx: &mut AnyTransaction<'_>) -> laravel::Result<()> {
    tx.schema()
        .create("volunteer_applications", |table| {
            table.id();
            table.string("name");
            table.string("phone");
            table.string("email").nullable();
            table.string("province");
            table.string("province_id");
            table.string("district");
            table.string("interest");
            table.string("availability");
            table.string("languages");
            table.text("experience").nullable();
            table.text("motivation");
            table.string("status");
            table.string("ip_address").nullable();
            table.timestamps();

            table.index(["created_at"]);
            table.index(["province_id"]);
            table.index(["status"]);
            table.index(["interest"]);
        })
        .await
}
