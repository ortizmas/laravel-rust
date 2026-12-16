use laravel::config::database::{ConnectionConfig, Database};
use laravel::config::{self, Env};
use laravel::db::AssertSqlSafe;

#[config::section]
fn database(env: &Env) -> Database {
    let mut database = Database::from_env(env);

    let mut postgres = ConnectionConfig::new("postgres://postgres@127.0.0.1/laravel");

    if let Some(search_path) = env.get::<String>("DB_SEARCH_PATH") {
        // Test databases are fresh copies, so the schema may not exist yet.
        postgres = postgres
            .initialize(AssertSqlSafe(format!("CREATE SCHEMA IF NOT EXISTS {search_path}")))
            .initialize(AssertSqlSafe(format!("SET search_path TO {search_path}")));
    }

    database.add_connection("postgres", postgres).apply_env(env);

    database
}
