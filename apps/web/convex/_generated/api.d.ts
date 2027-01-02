/* eslint-disable */
/**
 * Generated `api` utility.
 *
 * THIS CODE IS AUTOMATICALLY GENERATED.
 *
 * To regenerate, run `npx convex dev`.
 * @module
 */

import type * as access from "../access.js";
import type * as alerts from "../alerts.js";
import type * as alertsList from "../alertsList.js";
import type * as articles from "../articles.js";
import type * as auth from "../auth.js";
import type * as backup from "../backup.js";
import type * as content from "../content.js";
import type * as crm from "../crm.js";
import type * as crons from "../crons.js";
import type * as delivery from "../delivery.js";
import type * as emails from "../emails.js";
import type * as health from "../health.js";
import type * as http from "../http.js";
import type * as limits from "../limits.js";
import type * as outbox from "../outbox.js";
import type * as requests from "../requests.js";
import type * as serverKey from "../serverKey.js";
import type * as services from "../services.js";
import type * as settings from "../settings.js";
import type * as staff from "../staff.js";
import type * as stats from "../stats.js";
import type * as status from "../status.js";
import type * as whatsapp from "../whatsapp.js";

import type {
  ApiFromModules,
  FilterApi,
  FunctionReference,
} from "convex/server";

declare const fullApi: ApiFromModules<{
  access: typeof access;
  alerts: typeof alerts;
  alertsList: typeof alertsList;
  articles: typeof articles;
  auth: typeof auth;
  backup: typeof backup;
  content: typeof content;
  crm: typeof crm;
  crons: typeof crons;
  delivery: typeof delivery;
  emails: typeof emails;
  health: typeof health;
  http: typeof http;
  limits: typeof limits;
  outbox: typeof outbox;
  requests: typeof requests;
  serverKey: typeof serverKey;
  services: typeof services;
  settings: typeof settings;
  staff: typeof staff;
  stats: typeof stats;
  status: typeof status;
  whatsapp: typeof whatsapp;
}>;

/**
 * A utility for referencing Convex functions in your app's public API.
 *
 * Usage:
 * ```js
 * const myFunctionReference = api.myModule.myFunction;
 * ```
 */
export declare const api: FilterApi<
  typeof fullApi,
  FunctionReference<any, "public">
>;

/**
 * A utility for referencing Convex functions in your app's internal API.
 *
 * Usage:
 * ```js
 * const myFunctionReference = internal.myModule.myFunction;
 * ```
 */
export declare const internal: FilterApi<
  typeof fullApi,
  FunctionReference<any, "internal">
>;

export declare const components: {
  betterAuth: import("@convex-dev/better-auth/_generated/component.js").ComponentApi<"betterAuth">;
};
