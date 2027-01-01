import Link from "next/link";
import { api } from "../../../../../convex/_generated/api";
import { when } from "@/features/admin/labels";
import { backend, requirePerson } from "@/features/admin/session";
import { AdminShell } from "@/features/admin/shell";
import { reasons } from "@/features/admin/whatsapp/reasons";

export default async function WhatsappPage() {
  const person = await requirePerson("requests");
  const chats = await backend().fetchAuthQuery(api.whatsapp.chats, {});
  return (
    <AdminShell person={person} active="/admin/whatsapp" title="واتساب">
      <p>
        <Link className="ad-button ad-button-line" href="/admin/whatsapp/try">
          جرب المساعد
        </Link>
      </p>
      <section className="ad-card">
        <h2>المحادثات</h2>
        {chats.length ? (
          <ul className="ad-list">
            {chats.map((chat) => (
              <li key={chat._id}>
                <div>
                  <Link href={`/admin/whatsapp/${chat.phone.slice(1)}`}>
                    <bdi dir="ltr">{chat.phone}</bdi>
                  </Link>
                  <small>{when(chat.lastInboundAt)}</small>
                </div>
                {chat.waiting ? (
                  <span className="ad-tag" data-state="test">
                    {reasons[chat.waiting] ?? "مستني رد"}
                  </span>
                ) : null}
              </li>
            ))}
          </ul>
        ) : (
          <p>مفيش محادثات. الرد الآلي مقفول لحد ما يتوصل ويتفتح بكلمة صاحب المشروع.</p>
        )}
      </section>
    </AdminShell>
  );
}
