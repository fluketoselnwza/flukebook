import { Shell } from "@/components/platform";
import { getViewer } from "@/lib/auth/server";

export default async function Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  const viewer = await getViewer();
  return (
    <Shell
      copyrightYear={new Date().getFullYear()}
      signedIn={Boolean(viewer)}
      adminHref={viewer?.adminHref ?? null}
    >
      {children}
    </Shell>
  );
}
