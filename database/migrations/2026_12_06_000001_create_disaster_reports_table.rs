use laravel::db::AnyTransaction;

pub async fn migrate(tx: &mut AnyTransaction<'_>) -> laravel::Result<()> {
    tx.schema()
        .create("disaster_reports", |table| {
            table.id();
            table.string("name");
            table.string("phone");
            table.string("email").nullable();
            table.string("province");
            table.string("location");
            table.string("hazard");
            table.text("details");
            table.string("ip_address").nullable();
            table.timestamps();

            table.index(["created_at"]);
            table.index(["province"]);
            table.index(["hazard"]);
        })
        .await
}
