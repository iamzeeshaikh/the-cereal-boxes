"use client";

import Image from "next/image";
import Link from "next/link";
import { ChevronDown, Menu, PhoneCall, X } from "lucide-react";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Logo } from "@/components/ui/logo";
import type { NavMenus } from "@/data/menu";
import { navigation, productMenuGroups, siteConfig } from "@/data/site";
import { cn } from "@/lib/utils";

export function Header({ menus = {} }: { menus?: NavMenus }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="sticky top-0 z-50">
      <div
        className={cn(
          "border-b border-[rgba(21,36,58,0.08)] bg-[rgba(255,250,241,0.86)] backdrop-blur-xl transition",
          scrolled && "bg-[rgba(255,250,241,0.96)] shadow-[0_18px_44px_rgba(21,36,58,0.08)]",
        )}
      >
        <Container className="flex items-center justify-between gap-4 py-4">
          <Logo />

          <nav className="hidden items-center gap-6 lg:flex" aria-label="Primary navigation">
            {navigation.map((item) => {
              const menu = menus[item.href];
              const linkClass = cn(
                "inline-flex items-center gap-1 text-sm font-semibold text-[var(--color-ink)] transition hover:text-[var(--color-accent)]",
                isActivePath(pathname, item.href) && "text-[var(--color-accent)]",
              );
              if (!menu) {
                return (
                  <Link key={item.href} href={item.href} className={linkClass}>
                    {item.label}
                  </Link>
                );
              }
              return (
                <div key={item.href} className="group relative">
                  <Link href={item.href} className={linkClass}>
                    {item.label}
                    <ChevronDown className="size-3.5 transition group-hover:rotate-180" aria-hidden="true" />
                  </Link>
                  <div
                    className={cn(
                      "absolute top-full z-50 hidden pt-4 group-focus-within:block group-hover:block",
                      item.href === "/locations" ? "right-[-6rem]" : "left-1/2 -translate-x-1/2",
                      menu.wide ? "w-[min(680px,calc(100vw-2rem))]" : "w-[min(320px,calc(100vw-2rem))]",
                    )}
                  >
                    <div
                      className={cn(
                        "grid gap-5 rounded-[22px] border border-[rgba(21,36,58,0.08)] bg-white p-5 shadow-[0_24px_60px_rgba(21,36,58,0.14)]",
                        menu.wide && (menu.groups.length > 2 ? "grid-cols-4" : "grid-cols-2"),
                      )}
                    >
                      {menu.groups.map((group) => (
                        <div key={group.title}>
                          {group.href ? (
                            <Link
                              href={group.href}
                              className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--color-ink)] hover:text-[var(--color-accent)]"
                            >
                              {group.title}
                            </Link>
                          ) : (
                            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--color-muted)]">
                              {group.title}
                            </p>
                          )}
                          <ul className="mt-2 grid gap-1">
                            {group.items.map((link) => (
                              <li key={link.href}>
                                <Link
                                  href={link.href}
                                  className="flex items-center gap-3 rounded-xl px-2 py-1.5 text-sm font-medium text-[var(--color-ink)] transition hover:bg-[var(--color-shell)] hover:text-[var(--color-accent)]"
                                >
                                  {link.image ? (
                                    <Image
                                      src={link.image}
                                      alt=""
                                      width={40}
                                      height={40}
                                      sizes="40px"
                                      loading="lazy"
                                      className="size-10 shrink-0 rounded-lg object-cover"
                                    />
                                  ) : null}
                                  {link.label}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            <Link
              href={siteConfig.phoneHref}
              className="inline-flex items-center gap-2 rounded-full border border-[rgba(21,36,58,0.08)] bg-white px-4 py-2.5 text-sm font-semibold text-[var(--color-ink)] transition hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]"
            >
              <PhoneCall className="size-4" />
              {siteConfig.phone}
            </Link>
            <Button href="/request-a-quote" variant="secondary">
              Request a Quote
            </Button>
          </div>

          <button
            type="button"
            className="inline-flex rounded-full border border-[rgba(21,36,58,0.08)] bg-white p-3 text-[var(--color-ink)] lg:hidden"
            onClick={() => setOpen((value) => !value)}
            aria-label={open ? "Close menu" : "Open menu"}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </Container>
      </div>

      {open ? (
        <div className="border-b border-[rgba(21,36,58,0.08)] bg-[var(--color-shell)] lg:hidden">
          <Container className="grid gap-4 py-5">
            {navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className={cn(
                  "rounded-2xl border border-[rgba(21,36,58,0.08)] bg-white px-4 py-3 text-sm font-semibold text-[var(--color-ink)]",
                  isActivePath(pathname, item.href) && "border-[var(--color-accent)] text-[var(--color-accent)]",
                )}
              >
                {item.label}
              </Link>
            ))}

            {Object.entries(menus).map(([href, menu]) => {
              const parent = navigation.find((item) => item.href === href);
              return (
                <details key={href} className="rounded-[24px] border border-[rgba(21,36,58,0.08)] bg-white p-4">
                  <summary className="cursor-pointer text-sm font-semibold text-[var(--color-ink)]">
                    {parent ? `More in ${parent.label}` : "More pages"}
                  </summary>
                  <div className="mt-3 grid gap-4">
                    {menu.groups.map((group) => (
                      <div key={group.title} className="grid gap-2">
                        {group.href ? (
                          <Link href={group.href} onClick={() => setOpen(false)} className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--color-ink)]">
                            {group.title}
                          </Link>
                        ) : (
                          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--color-muted)]">{group.title}</p>
                        )}
                        {group.items.map((link) => (
                          <Link key={link.href} href={link.href} onClick={() => setOpen(false)} className="text-sm font-medium text-[var(--color-ink)]">
                            {link.label}
                          </Link>
                        ))}
                      </div>
                    ))}
                  </div>
                </details>
              );
            })}

            <div className="grid gap-3 rounded-[24px] border border-[rgba(21,36,58,0.08)] bg-white p-4">
              <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[var(--color-muted)]">
                Featured Categories
              </p>
              {productMenuGroups.flatMap((group) => group.items).slice(0, 8).map((item) => (
                  <Link key={item.href} href={item.href} className="text-sm font-medium text-[var(--color-ink)]">
                    {item.label}
                  </Link>
                ))}
            </div>

            <Button href="/request-a-quote" variant="secondary" className="justify-center">
              Get Custom Quote
            </Button>
          </Container>
        </div>
      ) : null}
    </header>
  );
}

function isActivePath(pathname: string, href: string) {
  const normalizedHref = href.replace(/\/$/, "") || "/";
  return pathname === normalizedHref;
}
