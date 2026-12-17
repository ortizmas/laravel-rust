use app::http::handlers::posts;
use app::models::{Post, User};
use laravel::testing::prelude::*;

#[laravel::test]
async fn the_index_lists_posts(app: Application) -> laravel::Result<()> {
    let post = Post::factory().create().await?;

    app.get("/posts")
        .await
        .assert_inertia()
        .component("Posts/Index")
        .equals("posts.0.title", post.title);

    Ok(())
}

#[laravel::test]
async fn a_post_can_be_viewed(app: Application) -> laravel::Result<()> {
    let post = Post::factory().create().await?;

    app.get(route!(posts::show, &post)?)
        .await
        .assert_inertia()
        .component("Posts/Show")
        .equals("post.title", post.title)
        .equals("post.body", post.body);

    Ok(())
}

#[laravel::test]
async fn a_missing_post_is_not_found(app: Application) {
    app.get("/posts/999999").await.assert_not_found();
}

#[laravel::test]
async fn users_can_create_a_post(app: Application) -> laravel::Result<()> {
    let user = User::factory().create().await?;

    let response = app
        .post("/posts")
        .acting_as(&user)
        .form([("title", "Olá mundo"), ("body", "Primeiro post.")])
        .await;

    let [post] = Post::all().await?.try_into().expect("exactly one post");
    assert_eq!(post.title, "Olá mundo");
    assert_eq!(post.body, "Primeiro post.");
    response.assert_redirect_to(route!(posts::show, &post)?);

    Ok(())
}

#[laravel::test]
async fn a_post_needs_a_title_and_body(app: Application) -> laravel::Result<()> {
    let user = User::factory().create().await?;

    app.post("/posts")
        .acting_as(&user)
        .json(json!({ "title": "", "body": "" }))
        .await
        .assert_status(422)
        .assert_invalid(&["title", "body"]);

    app.assert_database_count("posts", 0).await;

    Ok(())
}

#[laravel::test]
async fn guests_cannot_create_posts(app: Application) {
    app.post("/posts")
        .json(json!({ "title": "Olá mundo", "body": "Primeiro post." }))
        .await
        .assert_status(401);

    app.assert_database_count("posts", 0).await;
}

#[laravel::test]
async fn guests_are_redirected_to_login_when_creating_posts(app: Application) {
    app.post("/posts")
        .form([("title", "Olá mundo"), ("body", "Primeiro post.")])
        .await
        .assert_redirect_to("/login");

    app.assert_database_count("posts", 0).await;
}
