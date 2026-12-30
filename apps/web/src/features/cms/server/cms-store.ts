import "server-only";

import { ConvexHttpClient } from "convex/browser";
import { api } from "../../../../convex/_generated/api";

/**
 * T14-5 N10: قراية المحتوى المنشور من Convex على السيرفر.
 *
 * من غير CONVEX_URL الدوال بترجع فاضي، والموقع بيفضل شغال على الملفات
 * اللي في content/. يعني لوحة الإدارة بتضيف محتوى، وما بتكسرش الموقع
 * وهي لسه مش متوصلة.
 */

function getClient() {
  const url = process.env.CONVEX_URL || process.env.NEXT_PUBLIC_CONVEX_URL;
  return url ? new ConvexHttpClient(url) : null;
}

export function isCmsConnected() {
  return Boolean(process.env.CONVEX_URL || process.env.NEXT_PUBLIC_CONVEX_URL);
}

export async function getPublishedArticles() {
  const client = getClient();
  if (!client) return [];

  try {
    return await client.query(api.cms.publishedArticles, {});
  } catch {
    return [];
  }
}

export async function getPublishedProjects() {
  const client = getClient();
  if (!client) return [];

  try {
    return await client.query(api.cms.publishedProjects, {});
  } catch {
    return [];
  }
}

export async function getPublishedReviews() {
  const client = getClient();
  if (!client) return [];

  try {
    return await client.query(api.cms.publishedReviews, {});
  } catch {
    return [];
  }
}
