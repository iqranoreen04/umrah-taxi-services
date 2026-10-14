"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  ArrowRight,
  BriefcaseBusiness,
  Check,
  ChevronRight,
  MessageCircle,
  Search,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";
import {
  fareCategories,
  fareVehicles,
  type FareCategory,
} from "@/lib/data/fleet-fares";
import { buildWhatsAppLink } from "@/lib/site-config";

type FilterCategory = "All" | FareCategory;

export default function ChooseYourRide() {
  const [vehicleId, setVehicleId] = useState(fareVehicles[0].id);
  const [selectedFareIndex, setSelectedFareIndex] = useState(0);
  const [category, setCategory] = useState<FilterCategory>("All");
  const [query, setQuery] = useState("");

  const vehicle =
    fareVehicles.find((item) => item.id === vehicleId) ?? fareVehicles[0];
  const selectedFare = vehicle.fares[selectedFareIndex] ?? vehicle.fares[0];

  const visibleFares = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return vehicle.fares
      .map((fare, index) => ({ fare, index }))
      .filter(({ fare }) => category === "All" || fare.category === category)
      .filter(
        ({ fare }) =>
          !normalizedQuery || fare.service.toLowerCase().includes(normalizedQuery)
      );
  }, [category, query, vehicle]);

  const selectVehicle = (id: string) => {
    setVehicleId(id);
    setSelectedFareIndex(0);
    setCategory("All");
    setQuery("");
  };

  const selectCategory = (nextCategory: FilterCategory) => {
    setCategory(nextCategory);
    const firstMatch = vehicle.fares.findIndex(
      (fare) => nextCategory === "All" || fare.category === nextCategory
    );
    if (firstMatch >= 0) setSelectedFareIndex(firstMatch);
  };

  const bookingMessage = [
    "Assalamu Alaikum, I would like to book this fixed-fare ride:",
    "",
    `Vehicle: ${vehicle.name}`,
    `Journey: ${selectedFare.service}`,
    `Fare: SAR ${selectedFare.price}${selectedFare.unit ? ` ${selectedFare.unit}` : ""}`,
    "",
    "Please confirm availability. Jazak Allah Khair.",
  ].join("\n");

  return (
    <section className="relative overflow-hidden bg-[#071c18] section-py text-white">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-32 top-10 h-80 w-80 rounded-full bg-emerald/25 blur-[110px]" />
        <div className="absolute -right-24 bottom-0 h-96 w-96 rounded-full bg-gold/15 blur-[120px]" />
        <div className="absolute inset-0 opacity-[0.035] [background-image:linear-gradient(rgba(255,255,255,.8)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.8)_1px,transparent_1px)] [background-size:44px_44px]" />
      </div>

      <div className="container-mx container-px relative">
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-gold/30 bg-gold/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-gold-light">
            <Sparkles className="h-3.5 w-3.5" />
            Fleet &amp; fixed fares
          </div>
          <h2 className="font-display text-3xl font-bold sm:text-4xl lg:text-5xl">
            Choose Your Ride
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-white/65 sm:text-base">
            Select the vehicle that fits your group, then choose your journey to
            see the exact fare instantly. No meter and no hidden charges.
          </p>
        </div>

        <div className="mt-10 flex items-center justify-center gap-3 text-xs font-semibold sm:gap-5 sm:text-sm">
          <div className="flex items-center gap-2 text-white">
            <span className="grid h-7 w-7 place-items-center rounded-full bg-gold text-charcoal">1</span>
            Select vehicle
          </div>
          <span className="h-px w-8 bg-white/20 sm:w-16" />
          <div className="flex items-center gap-2 text-white/60">
            <span className="grid h-7 w-7 place-items-center rounded-full border border-white/20">2</span>
            Choose route
          </div>
        </div>

        <div
          className="mt-8 grid grid-cols-2 gap-3 lg:grid-cols-3 xl:grid-cols-6"
          role="radiogroup"
          aria-label="Choose a vehicle"
        >
          {fareVehicles.map((item, index) => {
            const selected = item.id === vehicle.id;
            return (
              <motion.button
                key={item.id}
                type="button"
                role="radio"
                aria-checked={selected}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.04 }}
                onClick={() => selectVehicle(item.id)}
                className={`group relative overflow-hidden rounded-2xl border p-3 text-left transition-all sm:p-4 ${
                  selected
                    ? "border-gold bg-white text-charcoal shadow-[0_18px_55px_rgba(0,0,0,.28)] ring-2 ring-gold/20"
                    : "border-white/10 bg-white/[0.055] text-white hover:-translate-y-1 hover:border-white/25 hover:bg-white/[0.09]"
                }`}
              >
                {item.featured && (
                  <span className="absolute left-3 top-3 z-10 rounded-full bg-gold px-2 py-1 text-[9px] font-bold uppercase tracking-wider text-charcoal">
                    Popular
                  </span>
                )}
                {selected && (
                  <span className="absolute right-3 top-3 z-10 grid h-6 w-6 place-items-center rounded-full bg-emerald text-white">
                    <Check className="h-3.5 w-3.5" />
                  </span>
                )}
                <div className={`relative mb-3 h-24 overflow-hidden rounded-xl sm:h-28 ${selected ? "bg-secondary/70" : "bg-white"}`}>
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    sizes="(max-width: 640px) 45vw, (max-width: 1280px) 30vw, 180px"
                    className="object-contain p-2 transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <p className={`text-[10px] font-bold uppercase tracking-[0.14em] ${selected ? "text-emerald" : "text-gold-light"}`}>
                  {item.category}
                </p>
                <h3 className="mt-1 truncate font-display text-sm font-bold sm:text-base">
                  {item.shortName}
                </h3>
                <div className={`mt-2 flex flex-wrap gap-x-3 gap-y-1 text-[11px] ${selected ? "text-muted-foreground" : "text-white/55"}`}>
                  <span className="inline-flex items-center gap-1">
                    <Users className="h-3 w-3" /> {item.passengers}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <BriefcaseBusiness className="h-3 w-3" /> {item.luggage}
                  </span>
                </div>
              </motion.button>
            );
          })}
        </div>

        <motion.div
          key={vehicle.id}
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-5 overflow-hidden rounded-[28px] border border-white/10 bg-[#f7f7f3] text-charcoal shadow-2xl shadow-black/20"
        >
          <div className="grid lg:grid-cols-[1.35fr_.65fr]">
            <div className="p-5 sm:p-7 lg:p-8">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.18em] text-emerald">Step 2</p>
                  <h3 className="mt-1 font-display text-2xl font-bold">Where would you like to go?</h3>
                </div>
                <div className="relative w-full sm:w-64">
                  <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <input
                    value={query}
                    onChange={(event) => setQuery(event.target.value)}
                    placeholder="Search a route"
                    className="h-11 w-full rounded-xl border border-border bg-white pl-10 pr-3 text-sm outline-none transition focus:border-emerald focus:ring-2 focus:ring-emerald/10"
                  />
                </div>
              </div>

              <div className="mt-5 flex gap-2 overflow-x-auto pb-2" aria-label="Filter routes">
                {fareCategories.map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => selectCategory(item)}
                    className={`whitespace-nowrap rounded-full px-4 py-2 text-xs font-semibold transition ${
                      category === item
                        ? "bg-emerald text-white shadow-md shadow-emerald/15"
                        : "border border-border bg-white text-muted-foreground hover:border-emerald/40 hover:text-emerald"
                    }`}
                  >
                    {item}
                  </button>
                ))}
              </div>

              <div className="mt-3 max-h-[390px] space-y-2 overflow-y-auto pr-1">
                {visibleFares.map(({ fare, index }) => {
                  const selected = index === selectedFareIndex;
                  return (
                    <button
                      key={`${fare.service}-${index}`}
                      type="button"
                      onClick={() => setSelectedFareIndex(index)}
                      className={`flex w-full items-center gap-3 rounded-2xl border p-3.5 text-left transition sm:p-4 ${
                        selected
                          ? "border-emerald bg-emerald/[0.06] shadow-sm"
                          : "border-border bg-white hover:border-emerald/30 hover:shadow-sm"
                      }`}
                    >
                      <span className={`grid h-8 w-8 shrink-0 place-items-center rounded-full ${selected ? "bg-emerald text-white" : "bg-secondary text-muted-foreground"}`}>
                        {selected ? <Check className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-sm font-semibold leading-5">{fare.service}</span>
                        <span className="mt-0.5 block text-[11px] font-medium uppercase tracking-wide text-muted-foreground">{fare.category}</span>
                      </span>
                      <span className="shrink-0 text-right">
                        <span className="block font-display text-lg font-bold text-emerald">{fare.price}</span>
                        <span className="block text-[10px] font-semibold uppercase text-muted-foreground">SAR {fare.unit ?? "fixed"}</span>
                      </span>
                    </button>
                  );
                })}
                {visibleFares.length === 0 && (
                  <div className="rounded-2xl border border-dashed border-border bg-white px-5 py-10 text-center text-sm text-muted-foreground">
                    No matching routes. Try another search or category.
                  </div>
                )}
              </div>
            </div>

            <aside className="relative overflow-hidden bg-gradient-to-br from-emerald via-emerald-dark to-[#061814] p-6 text-white sm:p-8 lg:p-9">
              <div className="absolute -right-16 -top-16 h-52 w-52 rounded-full border border-white/10" />
              <div className="absolute -right-7 -top-7 h-32 w-32 rounded-full border border-white/10" />
              <div className="relative">
                <div className="flex items-center justify-between">
                  <p className="text-xs font-bold uppercase tracking-[0.18em] text-gold-light">Your selection</p>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1.5 text-[10px] font-semibold">
                    <span className="h-1.5 w-1.5 rounded-full bg-green-400" />
                    Available to book
                  </span>
                </div>

                <div className="relative mt-5 h-36 overflow-hidden rounded-2xl bg-white">
                  <Image
                    src={vehicle.image}
                    alt={vehicle.name}
                    fill
                    sizes="(max-width: 1024px) 90vw, 360px"
                    className="object-contain p-3"
                  />
                </div>

                <h4 className="mt-5 font-display text-2xl font-bold">{vehicle.name}</h4>
                <div className="mt-2 flex gap-4 text-xs text-white/60">
                  <span className="inline-flex items-center gap-1.5"><Users className="h-3.5 w-3.5 text-gold-light" /> {vehicle.passengers} passengers</span>
                  <span className="inline-flex items-center gap-1.5"><BriefcaseBusiness className="h-3.5 w-3.5 text-gold-light" /> {vehicle.luggage} bags</span>
                </div>

                <div className="my-6 h-px bg-white/10" />

                <p className="text-xs font-semibold uppercase tracking-wider text-white/45">Selected journey</p>
                <p className="mt-2 min-h-[48px] text-sm font-semibold leading-6">{selectedFare.service}</p>

                <div className="mt-5 flex items-end justify-between rounded-2xl border border-gold/20 bg-gold/10 p-4">
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-wider text-white/50">Your fixed fare</p>
                    <p className="mt-1 text-xs text-white/55">Per vehicle{selectedFare.unit ? ` · ${selectedFare.unit}` : ""}</p>
                  </div>
                  <div className="text-right">
                    <span className="text-xs font-bold text-gold-light">SAR</span>
                    <span className="ml-1.5 font-display text-4xl font-bold text-white">{selectedFare.price}</span>
                  </div>
                </div>

                <ul className="mt-5 space-y-2.5 text-xs text-white/65">
                  <li className="flex items-center gap-2"><ShieldCheck className="h-4 w-4 text-gold-light" /> Private, air-conditioned vehicle</li>
                  <li className="flex items-center gap-2"><ShieldCheck className="h-4 w-4 text-gold-light" /> Professional local driver</li>
                  <li className="flex items-center gap-2"><ShieldCheck className="h-4 w-4 text-gold-light" /> Fare agreed before travel</li>
                </ul>

                <a
                  href={buildWhatsAppLink(bookingMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gold px-5 py-4 text-sm font-bold text-charcoal shadow-lg shadow-black/15 transition hover:bg-gold-light"
                >
                  <MessageCircle className="h-4 w-4" />
                  Book this ride
                  <ArrowRight className="h-4 w-4" />
                </a>
                <p className="mt-3 text-center text-[10px] text-white/40">Confirmation takes just a few minutes on WhatsApp.</p>
              </div>
            </aside>
          </div>
        </motion.div>

        <p className="mt-5 text-center text-xs text-white/40">
          All fares are in Saudi Riyals and apply per vehicle. Seasonal or special-request journeys are confirmed before booking.
        </p>
      </div>
    </section>
  );
}
