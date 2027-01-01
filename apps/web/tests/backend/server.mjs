/**
 * سيرفر تجربة محلي مكان Convex، في الذاكرة بس. بيشغل نفس ملفات convex/ الحقيقية على محاكي
 * convex-test، عشان اللوحة والفورم يتجربوا في متصفح من غير حساب. بيقف بياناته بتتمسح.
 *
 *   node tests/backend/server.mjs
 */
import { createServer as createHttp } from "node:http";
import { fileURLToPath } from "node:url";
import { makeFunctionReference } from "convex/server";
import { ConvexError, convexToJson, jsonToConvex } from "convex/values";
import { createServer as createVite } from "vite";

const root = fileURLToPath(new URL("../..", import.meta.url));
const port = Number(process.env.BACKEND_PORT ?? 3210);
const site = process.env.BACKEND_SITE ?? "http://localhost:3100";

const vite = await createVite({
  root,
  configFile: false,
  logLevel: "error",
  appType: "custom",
  server: { middlewareMode: true, hmr: false, ws: false, watch: null },
  ssr: { noExternal: ["convex-test", "@convex-dev/better-auth"] },
});
const { preload, setup } = await vite.ssrLoadModule("/convex/testing.setup.ts");
await preload();
const t = setup(site);

const read = async (request) => {
  const chunks = [];
  for await (const chunk of request) chunks.push(chunk);
  return Buffer.concat(chunks);
};

/** هوية الطلب من توكن المكتبة. التوقيع بيتراجع في Convex الحقيقي، والسيرفر ده للتجربة بس. */
const as = (header) => {
  if (!header?.startsWith("Bearer ")) return t;
  const claims = JSON.parse(Buffer.from(header.slice(7).split(".")[1], "base64url"));
  return t.withIdentity({ ...claims, subject: claims.sub, issuer: claims.iss });
};

/* المحاكي بيشغل عملية واحدة في المرة. */
let queue = Promise.resolve();
const inTurn = (work) => (queue = queue.then(work, work));

async function call(kind, body, header) {
  const { path, args } = JSON.parse(body);
  if (path.startsWith("test:")) {
    const reference = makeFunctionReference(path.slice(5));
    return { status: "success", value: convexToJson(await t[kind](reference, args)) };
  }
  const reference = makeFunctionReference(path);
  try {
    const value = await as(header)[kind](reference, jsonToConvex(args[0] ?? {}));
    return { status: "success", value: convexToJson(value ?? null), logLines: [] };
  } catch (error) {
    const data = error instanceof ConvexError || error?.data !== undefined ? error.data : undefined;
    if (data === undefined) console.error(path, error);
    return {
      status: "error",
      errorMessage: "Server Error",
      errorData: data === undefined ? undefined : convexToJson(typeof data === "string" ? data.replace(/^"|"$/g, "") : data),
      logLines: [],
    };
  }
}

createHttp(async (request, response) => {
  const body = await read(request);
  const url = new URL(request.url, `http://localhost:${port}`);
  try {
    const kind = /^\/api\/(query|mutation|action)$/.exec(url.pathname)?.[1];
    if (kind) {
      const answer = await inTurn(() => call(kind, body.toString(), request.headers.authorization));
      response.writeHead(200, { "Content-Type": "application/json" }).end(JSON.stringify(answer));
      return;
    }
    const headers = new Headers(Object.entries(request.headers).map(([name, value]) => [name, String(value)]));
    const answer = await inTurn(() =>
      t.fetch(url.pathname + url.search, {
        method: request.method,
        headers,
        body: body.length ? body.toString() : undefined,
      }),
    );
    const cookies = answer.headers.getSetCookie();
    response.writeHead(answer.status, { "Content-Type": "application/json", ...(cookies.length ? { "Set-Cookie": cookies } : {}) });
    response.end(await answer.text());
  } catch (error) {
    console.error(url.pathname, error?.message);
    response.writeHead(500).end();
  }
}).listen(port, () => console.log(`backend on ${port}`));
