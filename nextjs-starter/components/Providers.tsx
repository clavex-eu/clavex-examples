"use client";
// Providers.tsx — client component that wraps children in Auth.js SessionProvider
// and @clavex/react ClavexProvider (for PasskeyEnrollment + OrganizationSwitcher).
import { SessionProvider } from "next-auth/react";
import { ClavexProvider } from "@clavex/react";
import "@clavex/ui/styles.css";
import type { Session } from "next-auth";

export function Providers({
  session,
  children,
}: {
  session: Session | null;
  children: React.ReactNode;
}) {
  return (
    <SessionProvider session={session}>
      <ClavexProvider
        issuer={process.env.NEXT_PUBLIC_CLAVEX_URL!}
        clientId={process.env.NEXT_PUBLIC_CLAVEX_CLIENT_ID!}
      >{children}</ClavexProvider>
    </SessionProvider>
  );
}
