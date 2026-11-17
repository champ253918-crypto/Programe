"use client"

import { Middleware } from "./middleware/middleware";
export default function Admin() {
    // check api middle for verify usertype for admin
    Middleware();
    return (
        <div>

        </div>
    )
}