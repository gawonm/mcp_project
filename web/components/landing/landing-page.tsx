"use client";

import { useState } from "react";
import { SiteHeader } from "./site-header";
import { Hero } from "./hero";
import { BentoSection } from "./bento-section";
import { CriteriaSection } from "./criteria-section";
import { SiteFooter } from "./site-footer";
import { LoginDialog } from "./login-dialog";

export function LandingPage() {
  const [loginOpen, setLoginOpen] = useState(false);
  const openLogin = () => setLoginOpen(true);

  return (
    <>
      <SiteHeader onStart={openLogin} />
      <main className="flex-1">
        <Hero onStart={openLogin} />
        <BentoSection />
        <CriteriaSection onStart={openLogin} />
      </main>
      <SiteFooter />
      <LoginDialog open={loginOpen} onOpenChange={setLoginOpen} />
    </>
  );
}
