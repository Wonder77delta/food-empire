import { Link, useRouterState } from "@tanstack/react-router";
import * as Dialog from "@radix-ui/react-dialog";
import { Menu, MessageCircle, ShoppingBag, X } from "lucide-react";
import type { ReactNode } from "react";
import { MotionConfig } from "motion/react";
import { buttonClass } from "@/components/ui";
import { useOrderCount } from "@/lib/order-store";
import { site } from "@/lib/site";
import { generalEnquiry, whatsappUrl } from "@/lib/whatsapp";

const links = [
  { to: "/cakes", label: "Cakes" },
  { to: "/custom", label: "Custom" },
  { to: "/gallery", label: "Gallery" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
] as const;

function isCurrent(pathname: string, to: string) {
  return pathname === to || pathname.startsWith(`${to}/`);
}

export function SiteShell({ children }: { children: ReactNode }) {
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const count = useOrderCount();
  const wa = whatsappUrl(generalEnquiry);

  return (
    <MotionConfig reducedMotion="user">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-50 focus:rounded-md focus:bg-paper focus:px-3 focus:py-2"
      >
        Skip to content
      </a>
      <header className="sticky top-0 z-40 border-b border-forest/10 bg-cream/90 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4">
          <Link to="/" className="font-display text-sm font-medium tracking-widest text-deep sm:text-base">
            {site.wordmark}
          </Link>
          <nav className="hidden items-center gap-6 lg:flex" aria-label="Primary">
            {links.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                aria-current={isCurrent(pathname, link.to) ? "page" : undefined}
                className="text-sm font-medium text-deep/80 hover:text-deep data-[status=active]:text-deep"
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <Link to="/order" className={buttonClass("secondary", "px-3")} aria-label={`Order summary, ${count} items`}>
              <ShoppingBag className="size-4" aria-hidden="true" />
              <span className="hidden sm:inline">Order</span>
              <span className="tabular-nums">{count}</span>
            </Link>
            <a
              href={wa}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonClass("primary", "hidden px-3 sm:inline-flex")}
            >
              <MessageCircle className="size-4" aria-hidden="true" />
              WhatsApp
            </a>
            <Dialog.Root>
              <Dialog.Trigger className={buttonClass("secondary", "px-3 lg:hidden")} aria-label="Open menu">
                <Menu className="size-4" aria-hidden="true" />
              </Dialog.Trigger>
              <Dialog.Portal>
                <Dialog.Overlay className="fixed inset-0 z-50 bg-deep/40" />
                <Dialog.Content className="fixed inset-y-0 right-0 z-50 flex w-full max-w-sm flex-col bg-cream p-5 shadow-lg">
                  <div className="flex items-center justify-between">
                    <Dialog.Title className="font-display text-sm tracking-widest">{site.wordmark}</Dialog.Title>
                    <Dialog.Close className={buttonClass("ghost", "px-3")} aria-label="Close menu">
                      <X className="size-4" />
                    </Dialog.Close>
                  </div>
                  <nav className="mt-8 flex flex-col gap-2" aria-label="Mobile">
                    {links.map((link) => (
                      <Dialog.Close key={link.to} asChild>
                        <Link
                          to={link.to}
                          className="min-h-11 rounded-md px-2 py-2 text-lg text-deep"
                          aria-current={isCurrent(pathname, link.to) ? "page" : undefined}
                        >
                          {link.label}
                        </Link>
                      </Dialog.Close>
                    ))}
                    <Dialog.Close asChild>
                      <Link to="/order" className="min-h-11 rounded-md px-2 py-2 text-lg text-deep">
                        Order summary
                      </Link>
                    </Dialog.Close>
                  </nav>
                  <a
                    href={wa}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={buttonClass("primary", "mt-auto")}
                  >
                    Order via WhatsApp
                  </a>
                </Dialog.Content>
              </Dialog.Portal>
            </Dialog.Root>
          </div>
        </div>
      </header>
      <div id="main">{children}</div>
      <footer className="border-t border-forest/10 bg-deep text-cream">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 md:grid-cols-3">
          <div>
            <p className="font-display text-lg tracking-widest">{site.wordmark}</p>
            <p className="mt-3 text-sm leading-relaxed text-cream/80">
              A cake bakery in Isaga Tedo, Lagos. Cakes for celebrations. Pastries are not sold here.
            </p>
          </div>
          <div className="text-sm leading-relaxed">
            <p>{site.addressLines[0]}</p>
            <p>{site.addressLines[1]}</p>
            <p>{site.addressLines[2]}</p>
            <p className="mt-3">
              <a className="underline-offset-4 hover:underline" href={`tel:${site.phoneTel}`}>
                {site.phoneDisplay}
              </a>
            </p>
            <p className="mt-3 text-cream/80">Monday–Saturday, 8:00 AM–8:00 PM. Sunday closed.</p>
          </div>
          <div className="flex flex-col items-start gap-3 text-sm">
            {links.map((link) => (
              <Link key={link.to} to={link.to} className="hover:underline">
                {link.label}
              </Link>
            ))}
            <a href={wa} target="_blank" rel="noopener noreferrer" className="hover:underline">
              WhatsApp {site.phoneDisplay}
            </a>
          </div>
        </div>
        <div className="border-t border-cream/15">
          <p className="mx-auto max-w-6xl px-4 py-4 text-xs leading-relaxed text-cream/70">
            {site.sampleNotice} Site for Food Empire by {site.credit}.
          </p>
        </div>
      </footer>
      <a
        href={wa}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed right-4 bottom-4 z-40 inline-flex min-h-12 items-center gap-2 rounded-full bg-forest px-4 text-sm font-medium text-cream shadow-md"
      >
        <MessageCircle className="size-4" aria-hidden="true" />
        WhatsApp
      </a>
    </MotionConfig>
  );
}
