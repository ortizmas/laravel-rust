use laravel::prelude::*;
use serde_json::json;

use crate::http::handlers::posts;
use crate::http::handlers::welcome;
use crate::models::User;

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

    route.get("/request", async |request: Request| {
        Json(json!({
            "path": request.path(),
            "url": request.url().to_string(),
            "full_url": request.full_url().to_string(),
            "origin": request.origin().to_string(),
            "host": request.host(),
            "is_secure": request.is_secure(),
            "ip": request.ip(),
            "method": request.method().as_str()
        }))
    });

    route.fallback(async || laravel::abort(404));
}
