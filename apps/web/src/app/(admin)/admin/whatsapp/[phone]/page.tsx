import { notFound } from "next/navigation";
import { api } from "../../../../../../convex/_generated/api";
import { ActionForm, ConfirmCode } from "@/features/admin/action-form";
import { eraseCustomer, replyOnWhatsapp } from "@/features/admin/actions";
import { senders, when } from "@/features/admin/labels";
import { backend, requirePerson } from "@/features/admin/session";
import { AdminShell } from "@/features/admin/shell";
import { reasons } from "@/features/admin/whatsapp/reasons";

export default async function ChatPage({ params }: { params: Promise<{ phone: string }> }) {
  const person = await requirePerson("requests");
  const { phone } = await params;
  const found = await backend().fetchAuthQuery(api.whatsapp.chat, { phone: `+${phone}` });
  if (!found) notFound();
  const { chat, messages } = found;
  return (
    <AdminShell person={person} active="/admin/whatsapp" title="محادثة واتساب">
      <p className="ad-meta">
        <bdi dir="ltr">{chat.phone}</bdi>
        {chat.waiting ? (
          <span className="ad-tag" data-state="test">
            {reasons[chat.waiting] ?? "مستني رد"}
          </span>
        ) : null}
        {chat.stopped ? <span className="ad-tag">وقف الرسايل</span> : null}
      </p>
      <div className="ad-columns">
        <section className="ad-card">
          <h2>الكلام</h2>
          <ol className="ad-chat">
            {messages.map((message) => (
              <li key={message._id} data-from={message.from}>
                <small>
                  {senders[message.from]}، {when(message.at)}
                </small>
                <p>{message.text}</p>
              </li>
            ))}
          </ol>
          <ActionForm action={replyOnWhatsapp}>
            <input type="hidden" name="id" value={chat._id} />
            <label>
              رد على العميل
              <textarea name="text" rows={3} maxLength={1000} />
            </label>
            <div className="ad-buttons">
              <button className="ad-button">ابعت</button>
              <button className="ad-button ad-button-line" name="step" value="done">
                خلصت، رجع المساعد
              </button>
            </div>
          </ActionForm>
        </section>
        <section className="ad-card">
          <h2>الملخص</h2>
          <p className="ad-summary">{chat.summary}</p>
          {person.role === "owner" ? (
            <details>
              <summary>امسح كل بيانات العميل</summary>
              <p>المحادثة وكل طلبات الرقم ده هتتمسح، ومش هترجع.</p>
              <ActionForm action={eraseCustomer}>
                <input type="hidden" name="phone" value={chat.phone} />
                <ConfirmCode />
                <button className="ad-button ad-button-danger">امسح نهائي</button>
              </ActionForm>
            </details>
          ) : null}
        </section>
      </div>
    </AdminShell>
  );
}
