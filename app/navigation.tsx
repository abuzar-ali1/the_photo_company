"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ArrowDownRight, ArrowUpRight, Menu, X } from "lucide-react";
import { Brand } from "./brand";
import { useBooking } from "./flow";
import { instagram } from "./portfolio";
import { InstagramIcon, WhatsAppIcon, whatsappURL } from "./contact-info";

const links = [
  ["Home", "/"], ["About", "/about"], ["Portfolio", "/portfolio"], ["Films", "/films"],
  ["Services", "/services"], ["Plans", "/plans"], ["Blog", "/blog"], ["Contact", "/contact"],
];

export function Navigation() {
  const header = useRef<HTMLElement>(null);
  const menu = useRef<HTMLDialogElement>(null);
  const path = usePathname();
  const { planShoot } = useBooking();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const fallback = !CSS.supports("animation-timeline: scroll()");
    let frame = 0;
    function update() {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        setScrolled(window.scrollY > 24);
        if (fallback) {
          const length = document.documentElement.scrollHeight - window.innerHeight;
          const ratio = length > 0 ? Math.min(1, Math.max(0, window.scrollY / length)) : 0;
          header.current?.style.setProperty("--progress", String(ratio));
        }
      });
    }
    function closeMenu() { menu.current?.close(); }
    const resize = fallback ? new ResizeObserver(update) : null;
    resize?.observe(document.body);
    update();
    window.addEventListener("scroll", update, {passive: true});
    window.addEventListener("popstate", closeMenu);
    return () => {
      cancelAnimationFrame(frame);
      resize?.disconnect();
      window.removeEventListener("scroll", update);
      window.removeEventListener("popstate", closeMenu);
    };
  }, []);

  function navigation(mobile = false) {
    return links.map(([name, href]) => (
      <Link key={href} href={href} onClick={mobile ? () => menu.current?.close() : undefined}
        aria-current={path === href || path.startsWith(href + "/") ? "page" : undefined}>
        {name}{mobile && <ArrowDownRight />}
      </Link>
    ));
  }

  return (
    <header ref={header} className={"masthead pad" + (scrolled || path !== "/" ? " solid" : "")}>
      <Link href="/" aria-label="The Photo Company home"><Brand priority /></Link>
      <nav aria-label="Main">{navigation()}</nav>
      <div className="nav-actions">
        <a className="social" aria-label="The Photo Company on Instagram" href={instagram} target="_blank" rel="noreferrer">
          <InstagramIcon />
        </a>
        <button className="book-button" aria-haspopup="dialog" onClick={() => planShoot({})}>Book a shoot <ArrowUpRight /></button>
        <FloatingChat />
        <button className="menu-open" aria-label="Open navigation" aria-haspopup="dialog" onClick={() => menu.current?.showModal()}><Menu /></button>
      </div>
      <dialog ref={menu} className="mobile-menu pad" aria-label="Navigation">
        <div className="mobile-top">
          <Brand />
          <button aria-label="Close navigation" onClick={() => menu.current?.close()}><X /></button>
        </div>
        <nav aria-label="Mobile">
          {navigation(true)}
          <Link href="/#offer" onClick={() => menu.current?.close()}>First booking offer <ArrowDownRight /></Link>
        </nav>
      </dialog>
    </header>
  );
}

function FloatingChat() {
  const { enquiry } = useBooking();
  const topic = enquiry.session?.name || enquiry.shoot;
  const greeting = (topic ? "Hi Abdul, I’d like to discuss a shoot (" + topic + ")." : "Hi Abdul, I’d like to discuss a shoot.")
    + (enquiry.firstBooking ? " Can I use the 10% first-booking offer?" : "");
  return (
    <a className="floating-chat" aria-label="Chat on WhatsApp" href={whatsappURL(enquiry.brief || greeting)}
      target="_blank" rel="noreferrer">
      <span>Chat on WhatsApp</span><WhatsAppIcon />
    </a>
  );
}

// Animate only when a previously off-screen section enters the viewport.
// Content stays readable if the browser skips an animation or prints the page.
export function RevealSections() {
  const path = usePathname();
  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const offsets = new WeakMap<Element, number>();
    const observer = new IntersectionObserver(entries => {
      let delay = 0;
      for (const {target, isIntersecting, boundingClientRect} of entries) {
        if (!isIntersecting) {
          offsets.set(target, boundingClientRect.bottom < 0 ? -16 : 16);
          continue;
        }
        const offset = offsets.get(target);
        offsets.delete(target);
        if (!offset || reduce.matches || target.matches(":focus-within") || !target.animate) continue;
        target.animate(
          [{opacity: .32, translate: "0 " + offset + "px"}, {opacity: 1, translate: "0 0"}],
          {duration: 570, easing: "cubic-bezier(.2,.74,.19,1)", delay, fill: "backwards"}
        );
        delay = Math.min(delay + 45, 135);
      }
    }, {rootMargin: "24px 0px"});
    document.querySelectorAll("main [data-reveal], footer [data-reveal]").forEach(node => observer.observe(node));
    return () => observer.disconnect();
  }, [path]);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    function press(event: MouseEvent) {
      if (reduce.matches || !(event.target instanceof Element)) return;
      const control = event.target.closest<HTMLElement>(".session-card") ??
        event.target.closest<HTMLElement>("a, button, summary, .first-booking, .radio-options label");
      if (!control || !control.animate || (event.target instanceof HTMLLabelElement)) return;
      // Bound the distance so a large photograph moves as gently as an icon.
      const amount = Math.min(.045, 5 / Math.max(1, control.offsetWidth));
      control.animate(
        [{scale: 1 - amount}, {scale: 1 + amount * .16, offset: .68}, {scale: 1}],
        {duration: 290, easing: "cubic-bezier(.22,.72,.28,1)"}
      );
    }
    document.addEventListener("click", press, true);
    return () => document.removeEventListener("click", press, true);
  }, []);
  return null;
}
