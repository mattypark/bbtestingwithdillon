"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  PACKS,
  SHOP_DOMAIN,
  type Pack,
  type PurchaseType,
} from "@/lib/shopify-products";
import { useCart } from "./CartContext";

/*
  Full e-com PDP — near 1:1 Dirty Bastard product page layout:
  LEFT  — gallery + thumbnails, "view spec" bar, subscriber-club card
  RIGHT — social proof → kicker → title → description → pack selector →
          bundle banner → benefit tiles → Subscribe&Save/One-Time toggle →
          price box → pack-size cards (replaces delivery frequency) →
          SUBSCRIBE & SAVE button → Buy with Shop button
*/

const BENEFITS = [
  {
    title: "100% Recycled Materials",
    body: "Every ball starts as one collected through our nationwide bin network.",
  },
  {
    title: "40 Precision Drilled Holes",
    body: "Consistent flight and wind resistance, drilled to spec.",
  },
  {
    title: "Pro-Approved Spec",
    body: "USAPA bounce and durability matching the pros.",
  },
  {
    title: "Closed-Loop Program",
    body: "Crack one? Send it back — it becomes the next ball.",
  },
];

const CLUB_PERKS = [
  { bold: "Free shipping", rest: "on 36 & 100 packs" },
  { bold: "Cancel, pause, or skip", rest: "anytime" },
  { bold: "Swap pack sizes", rest: "between deliveries" },
  { bold: "Early access", rest: "to new gear and drops" },
];

const CLUB_REWARDS = [
  { count: "05", title: "FREE 3-Pack of BB-1s", sub: "after 5 orders", value: "$13" },
  { count: "10", title: "FREE BounceBack T-shirt", sub: "after 10 orders", value: "$30" },
  { count: "20", title: "FREE Legend's Pack", sub: "hat, tee, ball bag · after 20 orders", value: "$95" },
];

const PACK_CARDS: Record<Pack, { note: string; popular?: boolean }> = {
  "3": { note: "Casual play. Try BB-1 out." },
  "12": { note: "1-2 sessions a week. Most players.", popular: true },
  "36": { note: "Clubs & coaches. Free shipping." },
  "100": { note: "Facilities. Best value per ball." },
};

function Check({ dark = false }: { dark?: boolean }) {
  return (
    <span
      className={`mt-[2px] flex h-6 w-6 shrink-0 items-center justify-center rounded-full ${
        dark ? "bg-bb-deep" : "bg-bb-mid/15"
      }`}
    >
      <svg width="11" height="9" viewBox="0 0 14 11" fill="none" aria-hidden>
        <path
          d="M1 5.5L5 9.5L13 1.5"
          stroke={dark ? "#c6f000" : "#084734"}
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  );
}

export default function ProductDetail({ pack }: { pack: Pack }) {
  const initial = PACKS.find((p) => p.pack === pack) ?? PACKS[0];
  const [selectedPack, setSelectedPack] = useState<Pack>(initial.pack);
  const [purchaseType, setPurchaseType] = useState<PurchaseType>("subscription");
  const [galleryIdx, setGalleryIdx] = useState(0);
  const { addItem, openCart } = useCart();

  const current = PACKS.find((p) => p.pack === selectedPack) ?? initial;
  const isSub = purchaseType === "subscription";
  const savings = (current.onetime.price - current.subscription.price).toFixed(2);

  // Gallery: pack image + supporting shots (placeholders reuse existing assets)
  const gallery = [
    { src: current.image, alt: `BB-1 ${current.label}` },
    { src: "/bb1-ball.png", alt: "BB-1 ball close-up" },
    ...PACKS.filter((p) => p.pack !== current.pack).map((p) => ({
      src: p.image,
      alt: `BB-1 ${p.label}`,
    })),
  ];

  function cartLine() {
    return {
      id: isSub ? current.subscription.variantId : current.onetime.variantId,
      name: `BB-1 ${current.label}`,
      variant: isSub ? "Subscription — monthly" : "One-time purchase",
      price: isSub ? current.subscription.price : current.onetime.price,
      image: current.image,
      sellingPlanId: isSub ? current.subscription.sellingPlanId : undefined,
    };
  }

  function handleSubscribe() {
    addItem(cartLine());
    openCart();
  }

  // Direct Shop/checkout URL — /cart/add honors selling_plan (old :qty permalink doesn't)
  function shopPayUrl() {
    const params = new URLSearchParams({
      id: isSub ? current.subscription.variantId : current.onetime.variantId,
      quantity: "1",
    });
    if (isSub) params.set("selling_plan", current.subscription.sellingPlanId);
    params.set("return_to", "/checkout");
    return `https://${SHOP_DOMAIN}/cart/clear?return_to=${encodeURIComponent(
      `/cart/add?${params.toString()}`
    )}`;
  }

  return (
    <section className="w-full bg-bb-paper pt-10 pb-24 md:pt-16 md:pb-32">
      <div className="mx-auto grid max-w-6xl gap-12 px-6 lg:grid-cols-2 lg:gap-16">
        {/* ══════════ LEFT — gallery + club ══════════ */}
        <div>
          <motion.div
            className="flex aspect-square items-center justify-center overflow-hidden rounded-2xl bg-bb-court"
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
          >
            <Image
              src={gallery[galleryIdx].src}
              alt={gallery[galleryIdx].alt}
              width={720}
              height={720}
              priority
              className="h-auto w-[85%]"
            />
          </motion.div>

          {/* Thumbnail row */}
          <div className="mt-4 grid grid-cols-6 gap-2">
            {gallery.slice(0, 6).map((g, i) => (
              <button
                key={g.alt + i}
                onClick={() => setGalleryIdx(i)}
                aria-label={`View ${g.alt}`}
                className={`flex aspect-square items-center justify-center rounded-lg bg-bb-court transition-all ${
                  i === galleryIdx ? "ring-2 ring-bb-deep" : "opacity-60 hover:opacity-100"
                }`}
              >
                <Image src={g.src} alt={g.alt} width={100} height={100} className="h-auto w-[80%]" />
              </button>
            ))}
          </div>

          {/* View spec bar */}
          <a
            href="#spec"
            className="mt-6 flex items-center justify-center gap-2 rounded-xl border border-black/10 bg-white py-4 text-xs font-black tracking-[0.18em] text-bb-deep uppercase transition-colors hover:bg-bb-court"
          >
            View Full Ball Spec →
          </a>

          {/* Subscriber club card */}
          <div className="mt-6 rounded-2xl border border-bb-mid/40 bg-white p-6 md:p-8">
            <p className="sport-kicker text-bb-mid">Subscriber Exclusive</p>
            <p className="sport-display mt-2 text-2xl text-bb-deep md:text-3xl">
              Join the Bounce Club
            </p>
            <p className="mt-4 border-b border-dashed border-black/15 pb-4 text-sm text-bb-deep/70">
              Over <span className="font-bold text-bb-deep">$135 in free gear</span> unlocks
              as you play. Free gear at 5, 10, and 20 orders.
            </p>

            <ul className="mt-4 space-y-3">
              {CLUB_PERKS.map((perk) => (
                <li key={perk.bold} className="flex items-center gap-3 text-sm text-bb-deep/80">
                  <Check />
                  <span>
                    <span className="font-bold text-bb-deep">{perk.bold}</span> {perk.rest}
                  </span>
                </li>
              ))}
            </ul>

            <div className="mt-6 flex items-center justify-between">
              <p className="sport-kicker text-bb-mid">Play more, win more</p>
              <p className="sport-kicker text-bb-deep/50">$135+ in free gear</p>
            </div>

            <div className="mt-3 space-y-2">
              {CLUB_REWARDS.map((r) => (
                <div
                  key={r.count}
                  className="flex items-center gap-4 rounded-xl border border-black/10 bg-bb-paper p-4"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-bb-deep text-sm font-black text-bb-volt">
                    {r.count}
                  </span>
                  <div className="flex-1">
                    <p className="text-sm font-bold text-bb-deep">{r.title}</p>
                    <p className="text-xs text-bb-deep/50">{r.sub}</p>
                  </div>
                  <span className="text-sm font-black text-bb-mid">{r.value}</span>
                </div>
              ))}
            </div>

            <div className="mt-4 flex items-center justify-between rounded-xl bg-bb-deep px-5 py-4">
              <p className="text-xs font-black tracking-[0.18em] text-white uppercase">
                Total Member Value
              </p>
              <p className="text-lg font-black text-bb-volt">$135+</p>
            </div>
          </div>
        </div>

        {/* ══════════ RIGHT — buy column ══════════ */}
        <div>
          {/* Social proof */}
          <div className="flex items-center gap-3">
            <span className="text-sm font-bold tracking-[0.1em] text-bb-deep">★★★★★ 5.0</span>
            <span className="text-xs font-bold tracking-[0.12em] text-bb-deep/50 uppercase">
              · 10,000+ balls recycled
            </span>
          </div>

          <p className="sport-kicker mt-4 text-bb-mid">
            100% Recycled Performance Pickleballs
          </p>

          <h1 className="sport-display mt-2 text-6xl text-bb-deep md:text-7xl">
            BB-1 {current.label}
          </h1>
          <p className="mt-2 text-sm text-bb-deep/50 md:text-base">
            {current.count} Balls · Outdoor · USAPA Spec
          </p>

          <p className="mt-5 max-w-md text-sm leading-relaxed font-semibold text-bb-deep md:text-base">
            Same feel &amp; same bounce as professional-grade balls. Made entirely
            from recycled pickleballs.
          </p>
          <p className="mt-3 max-w-md text-sm leading-relaxed text-bb-deep/70">
            <span className="font-bold text-bb-deep">Best for:</span>{" "}
            {selectedPack === "3" && "Trying BB-1 out, casual weekend games."}
            {selectedPack === "12" && "Weekly players who go through balls fast."}
            {selectedPack === "36" && "Clubs, coaches, and league nights."}
            {selectedPack === "100" && "Facilities stocking every court."}
          </p>

          {/* Pack selector */}
          <p className="mt-7 text-sm font-bold text-bb-deep">Select Your Pack</p>
          <div className="mt-3 grid grid-cols-4 gap-2">
            {PACKS.map((p) => (
              <button
                key={p.pack}
                onClick={() => setSelectedPack(p.pack)}
                className={`rounded-lg border px-2 py-3 text-sm font-bold transition-all ${
                  p.pack === selectedPack
                    ? "border-bb-deep bg-white text-bb-deep ring-1 ring-bb-deep"
                    : "border-black/15 bg-white text-bb-deep/60 hover:border-bb-deep hover:text-bb-deep"
                }`}
              >
                {p.label}
              </button>
            ))}
          </div>

          {/* Bundle banner */}
          <button
            onClick={() => setSelectedPack("100")}
            className="mt-3 flex w-full items-center justify-center gap-3 rounded-lg bg-bb-deep py-3.5 text-sm font-bold text-white transition-colors hover:bg-bb-mid"
          >
            Or stock the whole court →
            <span className="rounded bg-bb-volt px-2 py-0.5 text-xs font-black text-bb-deep">
              100-PACK SAVES $20/ORDER
            </span>
          </button>

          {/* Benefit tiles */}
          <div id="spec" className="mt-7 grid gap-3 sm:grid-cols-2">
            {BENEFITS.map((b) => (
              <div
                key={b.title}
                className="flex gap-3 rounded-xl border border-black/10 bg-white p-4"
              >
                <Check dark />
                <div>
                  <p className="text-xs font-black tracking-wide text-bb-deep uppercase">
                    {b.title}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-bb-deep/60">{b.body}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Purchase type toggle */}
          <div className="mt-7 grid grid-cols-2 overflow-hidden rounded-lg border border-black/15">
            <button
              onClick={() => setPurchaseType("subscription")}
              className={`py-4 text-sm font-bold transition-colors ${
                isSub ? "bg-bb-deep text-white" : "bg-white text-bb-deep/60 hover:text-bb-deep"
              }`}
            >
              Subscribe &amp; Save
            </button>
            <button
              onClick={() => setPurchaseType("onetime")}
              className={`py-4 text-sm font-bold transition-colors ${
                !isSub ? "bg-bb-deep text-white" : "bg-white text-bb-deep/60 hover:text-bb-deep"
              }`}
            >
              One-Time Purchase
            </button>
          </div>

          {/* Price box */}
          <div className="mt-4 rounded-xl border border-bb-mid/60 bg-white p-6">
            <span className="inline-block rounded-full bg-bb-volt px-3 py-1 text-[10px] font-black tracking-[0.15em] text-bb-deep uppercase">
              {isSub ? "Save every order" : "One-time"}
            </span>

            <div className="mt-4 space-y-3">
              <div className={`flex items-baseline justify-between ${isSub ? "" : "opacity-40"}`}>
                <div>
                  <p className="text-sm font-bold text-bb-deep">Subscribe</p>
                  <p className="text-xs text-bb-deep/50">
                    Delivered monthly · {current.shippingNote}
                  </p>
                </div>
                <p className="text-3xl font-black text-bb-deep">
                  ${current.subscription.price.toFixed(2)}
                </p>
              </div>

              <div className={`flex items-baseline justify-between ${!isSub ? "" : "opacity-40"}`}>
                <div>
                  <p className="text-sm font-bold text-bb-deep">One-time</p>
                  <p className="text-xs text-bb-deep/50">{current.shippingNote}</p>
                </div>
                <p className="text-2xl font-black text-bb-deep">
                  ${current.onetime.price.toFixed(2)}
                </p>
              </div>

              {isSub && (
                <div className="flex items-baseline justify-between border-t border-black/10 pt-3">
                  <p className="text-sm font-bold text-bb-mid">You save every order</p>
                  <p className="text-xl font-black text-bb-mid">${savings}</p>
                </div>
              )}
            </div>

            <p className="mt-4 text-xs leading-relaxed text-bb-deep/50">
              You run the pace. Skip, move your delivery date, or cancel anytime.
              Your first box ships now — after that, it comes monthly.
            </p>
          </div>

          {/* Pack size cards (Dirty Bastard delivery-frequency section, sized to BB packs) */}
          <p className="mt-7 text-sm font-bold text-bb-deep">Pack Size</p>
          <p className="mt-1 text-xs text-bb-deep/60">
            We recommend <span className="font-bold text-bb-deep">12 balls</span> for weekly
            players, <span className="font-bold text-bb-deep">36+</span> for clubs.
          </p>

          <div className="mt-3 grid gap-2">
            <button
              onClick={() => setSelectedPack("12")}
              className={`relative rounded-xl border p-4 text-left transition-all ${
                selectedPack === "12"
                  ? "border-bb-deep bg-white ring-1 ring-bb-deep"
                  : "border-black/15 bg-white hover:border-bb-deep"
              }`}
            >
              <span className="absolute -top-2.5 right-4 rounded bg-bb-volt px-2 py-0.5 text-[9px] font-black tracking-[0.12em] text-bb-deep uppercase">
                Most Popular
              </span>
              <p className="text-sm font-black text-bb-deep">12-Pack</p>
              <p className="text-xs text-bb-deep/50">{PACK_CARDS["12"].note}</p>
            </button>

            <div className="grid grid-cols-3 gap-2">
              {(["3", "36", "100"] as Pack[]).map((pk) => (
                <button
                  key={pk}
                  onClick={() => setSelectedPack(pk)}
                  className={`rounded-xl border p-4 text-left transition-all ${
                    selectedPack === pk
                      ? "border-bb-deep bg-white ring-1 ring-bb-deep"
                      : "border-black/15 bg-white hover:border-bb-deep"
                  }`}
                >
                  <p className="text-sm font-black text-bb-deep">
                    {PACKS.find((p) => p.pack === pk)!.label}
                  </p>
                  <p className="mt-1 text-[11px] leading-snug text-bb-deep/50">
                    {PACK_CARDS[pk].note}
                  </p>
                </button>
              ))}
            </div>
          </div>

          <p className="mt-3 text-xs text-bb-deep/50">
            Not sure? Most players go through about 12 balls a month — the 12-pack is
            our recommended starting point.
          </p>

          {/* CTAs — subscribe + Shop Pay */}
          <button
            onClick={handleSubscribe}
            className="mt-5 w-full rounded-lg bg-bb-deep py-4 text-sm font-black tracking-[0.2em] text-white uppercase transition-colors duration-200 hover:bg-bb-mid"
          >
            {isSub ? "Subscribe & Save" : "Add to Cart"}
          </button>
          <a
            href={shopPayUrl()}
            className="mt-2 flex w-full items-center justify-center gap-2 rounded-lg bg-[#5a31f4] py-4 text-sm font-bold text-white transition-opacity hover:opacity-90"
          >
            Buy with{" "}
            <span className="text-lg leading-none font-black tracking-tight">shop</span>
          </a>
        </div>
      </div>
    </section>
  );
}
