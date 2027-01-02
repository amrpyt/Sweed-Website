import { httpRouter } from "convex/server";
import { authComponent, createAuth } from "./auth";
import { verify, webhook } from "./whatsapp";

const http = httpRouter();
authComponent.registerRoutes(http, createAuth);
http.route({ path: "/whatsapp", method: "GET", handler: verify });
http.route({ path: "/whatsapp", method: "POST", handler: webhook });

export default http;
