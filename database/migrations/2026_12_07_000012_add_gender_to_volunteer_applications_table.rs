use laravel::db::AnyTransaction;

pub async fn migrate(tx: &mut AnyTransaction<'_>) -> laravel::Result<()> {
    tx.schema()
        .alter("volunteer_applications", |table| {
            table.string("gender").default("prefer_not_to_say");
            table.index(["gender"]);
        })
        .await
}
