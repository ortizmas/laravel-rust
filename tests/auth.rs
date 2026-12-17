use app::models::User;
use laravel::model::create;
use laravel::testing::prelude::*;

#[laravel::test]
async fn the_login_page_can_be_rendered(app: Application) {
    app.get("/login").await.assert_inertia().component("auth/Login");
}

#[laravel::test]
async fn users_can_log_in(app: Application) -> laravel::Result<()> {
    let user = create!(User::factory() { password: "password" }).await?;

    app.post("/login")
        .form([("email", user.email.as_str()), ("password", "password")])
        .await
        .assert_redirect_to("/posts")
        .assert_authenticated_as(&user);

    Ok(())
}

#[laravel::test]
async fn users_cannot_log_in_with_a_wrong_password(app: Application) -> laravel::Result<()> {
    let user = create!(User::factory() { password: "password" }).await?;

    app.post("/login")
        .form([("email", user.email.as_str()), ("password", "wrong-password")])
        .await
        .assert_invalid(&["email"])
        .assert_guest();

    Ok(())
}

#[laravel::test]
async fn logged_in_users_are_redirected_away_from_the_login_page(app: Application) -> laravel::Result<()> {
    let user = User::factory().create().await?;

    app.get("/login").acting_as(&user).await.assert_redirect_to("/posts");

    Ok(())
}

#[laravel::test]
async fn the_registration_page_can_be_rendered(app: Application) {
    app.get("/register").await.assert_inertia().component("auth/Register");
}

#[laravel::test]
async fn new_users_can_register(app: Application) -> laravel::Result<()> {
    let response = app
        .post("/register")
        .form([
            ("name", "Maria Silva"),
            ("email", "Maria@Example.com"),
            ("password", "uma-senha-segura"),
            ("password_confirmation", "uma-senha-segura"),
        ])
        .await;

    let user = User::first_where(User::email.eq("maria@example.com"))
        .await?
        .expect("user was registered");
    response.assert_redirect_to("/posts").assert_authenticated_as(&user);

    Ok(())
}

#[laravel::test]
async fn registration_needs_a_unique_email_and_confirmed_password(app: Application) -> laravel::Result<()> {
    let existing = User::factory().create().await?;

    app.post("/register")
        .json(json!({
            "name": "Maria Silva",
            "email": existing.email,
            "password": "uma-senha-segura",
            "password_confirmation": "outra-senha",
        }))
        .await
        .assert_status(422)
        .assert_invalid(&["email", "password"]);

    app.assert_database_count("users", 1).await;

    Ok(())
}

#[laravel::test]
async fn users_can_log_out(app: Application) -> laravel::Result<()> {
    let user = User::factory().create().await?;

    app.post("/logout")
        .acting_as(&user)
        .await
        .assert_redirect_to("/")
        .assert_guest();

    Ok(())
}
