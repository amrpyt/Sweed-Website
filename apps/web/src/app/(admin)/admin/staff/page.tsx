import { api } from "../../../../../convex/_generated/api";
import { ActionForm, ConfirmCode } from "@/features/admin/action-form";
import { changeStaff, inviteStaff } from "@/features/admin/actions";
import { roles } from "@/features/admin/labels";
import { backend, requirePerson } from "@/features/admin/session";
import { AdminShell } from "@/features/admin/shell";

const RoleSelect = ({ value }: { value?: string }) => (
  <label>
    الدور
    <select name="role" defaultValue={value ?? "requests"}>
      {Object.entries(roles).map(([role, label]) => (
        <option key={role} value={role}>
          {label}
        </option>
      ))}
    </select>
  </label>
);

export default async function StaffPage() {
  const person = await requirePerson("owner");
  const people = await backend().fetchAuthQuery(api.staff.list, {});
  return (
    <AdminShell person={person} active="/admin/staff" title="الموظفين">
      <div className="ad-columns">
        <div>
          {people.map((one) => (
            <section key={one._id} className="ad-card">
              <h2>{one.name}</h2>
              <p className="ad-meta">
                <span dir="ltr">{one.email}</span>
                <span>{roles[one.role]}</span>
                <span className="ad-tag" data-state={one.active && one.authId ? "on" : "off"}>
                  {!one.active ? "موقوف" : one.authId ? "شغال" : "مستني يفتح الدعوة"}
                </span>
              </p>
              <details>
                <summary>تعديل</summary>
                <ActionForm action={changeStaff}>
                  <input type="hidden" name="id" value={one._id} />
                  <RoleSelect value={one.role} />
                  <ConfirmCode />
                  <div className="ad-buttons">
                    <button className="ad-button" name="step" value="role">احفظ الدور</button>
                    <button className="ad-button ad-button-line" name="step" value={one.active ? "stop" : "start"}>
                      {one.active ? "وقف الحساب" : "شغل الحساب"}
                    </button>
                    {one.email === person.email ? null : (
                      <button className="ad-button ad-button-line" name="step" value="reset">
                        نسي كلمة السر أو ضاع موبايله
                      </button>
                    )}
                  </div>
                </ActionForm>
              </details>
            </section>
          ))}
        </div>
        <section className="ad-card">
          <h2>ادعي شخص</h2>
          <ActionForm action={inviteStaff}>
            <label>
              الاسم
              <input name="name" required minLength={2} maxLength={80} />
            </label>
            <label>
              البريد
              <input name="email" type="email" required dir="ltr" maxLength={200} />
            </label>
            <RoleSelect />
            <ConfirmCode />
            <button className="ad-button">ابعت الدعوة</button>
          </ActionForm>
        </section>
      </div>
    </AdminShell>
  );
}
