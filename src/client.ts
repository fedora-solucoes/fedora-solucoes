const root = document.documentElement;
const moving = !root.classList.contains("still");
const one = <T extends HTMLElement = HTMLElement>(s: string) =>
  document.querySelector<T>(s)!;
const all = (s: string) =>
  Array.from(document.querySelectorAll<HTMLElement>(s));
// No computador, o wa.me para numa página intermediária. O WhatsApp Web abre a conversa.
if (matchMedia("(hover: hover) and (pointer: fine)").matches)
  document
    .querySelectorAll<HTMLAnchorElement>('a[href^="https://wa.me/"]')
    .forEach((a) => {
      a.href =
        "https://web.whatsapp.com/send?phone=" +
        a.pathname.slice(1) +
        "&" +
        a.search.slice(1);
    });
const menu = one(".menu"),
  links = one("#links");
function toggle(open = false) {
  links.classList.toggle("open", open);
  menu.setAttribute("aria-expanded", String(open));
}
menu.onclick = () => toggle(!links.classList.contains("open"));
links.onclick = () => toggle();
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && links.classList.contains("open")) {
    toggle();
    menu.focus();
  }
});
document.addEventListener("focusin", (e) => {
  if (!(e.target as Element).closest("header")) toggle();
});
document.addEventListener("click", (e) => {
  if (!(e.target as Element).closest("header")) toggle();
});
const nav = all("#links a:not(.outline-btn)");
function highlight() {
  one("header").classList.toggle("scrolled", scrollY > 12);
  let current = nav
    .filter(
      (a) =>
        one(a.getAttribute("href")!).getBoundingClientRect().top <
        innerHeight * 0.4,
    )
    .pop();
  nav.forEach((a) =>
    a === current
      ? a.setAttribute("aria-current", "location")
      : a.removeAttribute("aria-current"),
  );
}
highlight();
addEventListener("scroll", highlight, { passive: true });
function target() {
  const detail = document.getElementById(location.hash.slice(1));
  if (detail instanceof HTMLDetailsElement) detail.open = true;
}
addEventListener("hashchange", target);
target();
all("[data-mock]").forEach(
  (item) =>
    (item.ontoggle = () => {
      if (!item.hasAttribute("open")) return;
      all(".preview>div").forEach((el, i) => {
        el.hidden = String(i) !== item.dataset.mock;
        if (!el.hidden && moving)
          el.animate([{ opacity: 0.35 }, { opacity: 1 }], { duration: 400 });
      });
    }),
);
const filters = all(".filters button");
filters.forEach(
  (button, index) =>
    (button.onclick = () => {
      filters.forEach((el) =>
        el.setAttribute("aria-pressed", String(button === el)),
      );
      all("article").forEach((card) => {
        card.hidden =
          index !== 0 && card.dataset.cat !== button.textContent?.trim();
        if (moving && !card.hidden)
          card.animate(
            [
              { opacity: 0, transform: "translateY(12px)" },
              { opacity: 1, transform: "none" },
            ],
            { duration: 380 },
          );
      });
    }),
);
all("article").forEach((card) => {
  const modal = card.querySelector("dialog")!;
  card.querySelector("button")!.disabled = false;
  card.querySelector("button")!.onclick = () => {
    modal.showModal();
    modal.scrollTop = 0;
    if (moving)
      modal.animate(
        [
          { opacity: 0, transform: "scale(.96)" },
          { opacity: 1, transform: "none" },
        ],
        { duration: 250 },
      );
  };
  modal.onclick = (e) => {
    if (e.target === modal) modal.close();
  };
});
let active = 0;
const art = one<HTMLImageElement>("#forma");
all(".controls button").forEach(
  (btn, i) =>
    (btn.onclick = () => {
      active = (active + (i ? 1 : 2)) % 3;
      art.src = "/forma-" + active + ".webp";
      one(".controls span").textContent = "0" + (active + 1);
      one(".track").style.setProperty("--shift", active * 100 + "%");
      if (moving)
        art.animate(
          [
            { opacity: 0.25, transform: "rotate(-6deg)" },
            { opacity: 1, transform: "none" },
          ],
          { duration: 550 },
        );
    }),
);
root.classList.add("enhanced");
async function animate() {
  const [{ gsap }, { ScrollTrigger }] = await Promise.all([
    import("gsap"),
    import("gsap/ScrollTrigger"),
  ]);
  gsap.registerPlugin(ScrollTrigger);
  gsap.from("h1 b", {
    yPercent: 98,
    stagger: 0.07,
    ease: "power3.out",
    duration: 0.85,
  });
  gsap.from(".pitch,.bar", {
    y: 12,
    opacity: 0.25,
    duration: 0.8,
    stagger: 0.08,
  });
  gsap.to("#forma", {
    yPercent: -1.3,
    duration: 4,
    repeat: -1,
    yoyo: true,
    ease: "sine.inOut",
    scrollTrigger: {
      trigger: ".hero",
      toggleActions: "play pause resume pause",
    },
  });
  gsap.from(".art", {
    rotate: -10,
    scale: 0.9,
    duration: 1.5,
    ease: "power3.out",
  });
  gsap.utils
    .toArray<HTMLElement>(".block-section h2,ol li,.filters,.local .objects")
    .forEach((el) => {
      gsap.from(el, {
        scrollTrigger: { trigger: el, start: "top 96%", once: true },
        y: 24,
        opacity: 0.55,
        duration: 0.75,
        ease: "power2.out",
        clearProps: "transform,opacity",
      });
    });
  const mm = gsap.matchMedia();
  mm.add("(min-width: 900px)", () => {
    gsap.to(".art", {
      yPercent: 9,
      scrollTrigger: {
        trigger: ".hero",
        start: "top top",
        end: "bottom top",
        scrub: true,
      },
    });
    const move = gsap.quickTo(".float", "rotation", {
      duration: 1.2,
      ease: "power2.out",
    });
    const pointer = (e: PointerEvent) =>
      move(9 * (e.clientX / innerWidth - 0.5));
    one(".hero").addEventListener("pointermove", pointer);
    return () => one(".hero").removeEventListener("pointermove", pointer);
  });
}
if (moving) void animate();
