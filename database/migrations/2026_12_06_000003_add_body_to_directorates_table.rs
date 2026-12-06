use laravel::db::AnyTransaction;

pub async fn migrate(tx: &mut AnyTransaction<'_>) -> laravel::Result<()> {
    tx.schema()
        .alter("directorates", |table| {
            table.text("body_en").nullable();
            table.text("body_dr").nullable();
            table.text("body_ps").nullable();
        })
        .await
}
