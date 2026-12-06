use laravel::db::AnyTransaction;

pub async fn migrate(tx: &mut AnyTransaction<'_>) -> laravel::Result<()> {
    tx.schema()
        .create("disaster_incidents", |table| {
            table.id();
            table.string("slug").unique();
            table.string("title");
            table.string("hazard_type");
            table.string("status");
            table.string("province_id");
            table.string("province");
            table.string("district").nullable();
            table.date("occurred_on");
            table.text("summary");
            table.integer("deaths").default(0);
            table.integer("injured").default(0);
            table.integer("missing").default(0);
            table.integer("affected_families").default(0);
            table.integer("destroyed_houses").default(0);
            table.integer("damaged_houses").default(0);
            table.integer("displaced_families").default(0);
            table.timestamps();

            table.index(["status", "occurred_on"]);
            table.index(["province_id", "occurred_on"]);
            table.index(["hazard_type", "occurred_on"]);
        })
        .await
}
