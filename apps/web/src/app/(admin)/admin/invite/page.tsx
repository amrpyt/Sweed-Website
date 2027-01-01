import { InviteForm } from "@/features/admin/auth-forms";
import { AdminDoor } from "@/features/admin/shell";

export default function InvitePage() {
  return (
    <AdminDoor title="افتح حسابك" note="اختار كلمة سر ليك إنت بس.">
      <InviteForm />
    </AdminDoor>
  );
}
