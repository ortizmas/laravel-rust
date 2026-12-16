use laravel::prelude::*;

use crate::http::handlers::welcome;
use crate::models::User;
use crate::http::handlers::posts;

pub fn routes(route: &mut Router) {
    route.get("/", welcome::show);

    route.get("/hello", || async { "Hello, world!" });

    route.get("/users/{user}", async |user: User| user.name);

    route.permanent_redirect("/blog/{*slug}", "https://flexcod.com/");

    route.prefix("/posts").group(|route| {
        route.get("/", posts::index);
        route.get("/{post}", posts::show);
        route.post("/", posts::store);
    });

    route.fallback(async || laravel::abort(404));
}
