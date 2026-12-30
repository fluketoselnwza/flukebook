import { Account } from "@/components/platform";
import { getViewer } from "@/lib/auth/server";
import { redirect } from "next/navigation";

export default async function AccountPage() {
  const viewer = await getViewer();
  if (!viewer) redirect("/login");

  return (
    <Account
      userId={viewer.id}
      loginEmail={viewer.email}
      adminHref={viewer.adminHref}
    />
  );
}

export const metadata = {
  title: "บัญชีของฉัน | FLUKEBOOK",
  robots: { index: false, follow: false },
};
