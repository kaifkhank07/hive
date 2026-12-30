"use client";

import { useState } from "react";
import Description from "../utils/Description";
import Eyebrow from "../utils/Eyebrow";
import Heading from "../utils/Heading";
import ScrollReveal from "../animation/ScrollReveal";
import Image from "next/image";
import { useAssets } from "@/data/assets";

export default function ReferHero() {
  const assets = useAssets();
  const [phone, setPhone] = useState("");
  const [generatedCode, setGeneratedCode] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  function handleGenerate(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const digits = phone.replace(/\D/g, "");
    const suffix = digits.slice(-4).padStart(4, "2") || "2026";
    setGeneratedCode(`HIVE-${suffix}`);
    setCopied(false);
  }

  async function handleCopy() {
    if (!generatedCode) return;
    try {
      await navigator.clipboard.writeText(generatedCode);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API unavailable
    }
  }

  return (
    <section className="w-full py-6 sm:py-8 lg:py-14">
      <div className="max-w-width mx-auto px-4 sm:px-6 lg:px-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-10">
          {/* Left Content */}
          <ScrollReveal stagger={0.08} delay={0.2} className="space-y-6 lg:col-span-7">
            <Eyebrow text="Refer & Earn" />

            <Heading
              firstText="Bring a friend. Get up to"
              secondText="₹1,000."
              className="max-w-[37rem]"
              secondTextClassName="mt-1 inline-block rounded-xl bg-yellow px-3.5 py-0.5 text-black sm:rounded-2xl"
            />

            <Description
              text="Share your code. When your friend signs up and books, you both get vouchers worth up to ₹1,000 each."
              className="max-w-[30rem]"
            />

            {/* Generate Code Bar */}
            <form
              onSubmit={handleGenerate}
              className="flex max-w-md items-center gap-2 rounded-2xl border border-beige bg-white p-2 pl-5"
            >
              <div className="flex-1">
                <label
                  htmlFor="refer-phone"
                  className="block text-[12px] font-semibold uppercase tracking-wider text-brown/70"
                >
                  Your phone
                </label>
                <input
                  id="refer-phone"
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91"
                  className="w-full bg-transparent text-[14px] text-black placeholder:text-brown/50 outline-none"
                />
              </div>

              <button
                type="submit"
                className="shrink-0 cursor-pointer rounded-2xl bg-black px-5 py-3 text-[12px] sm:text-[14px] font-semibold text-yellow transition-colors hover:bg-brown"
              >
                Generate my code
              </button>
            </form>

            {generatedCode && (
              <div className="inline-flex items-center gap-3 rounded-2xl border border-beige bg-white px-4 py-2">
                <span className="text-[14px] text-brown">Your referral code:</span>
                <span className="font-unbounded text-[12px] font-bold text-black">
                  {generatedCode}
                </span>
                <button
                  type="button"
                  onClick={handleCopy}
                  className=" text-[13px] cursor-pointer rounded-full bg-yellow px-3 py-1 font-semibold text-black"
                >
                  {copied ? "Copied!" : "Copy"}
                </button>
              </div>
            )}
          </ScrollReveal>

          {/* Right Voucher Card */}
          <ScrollReveal delay={0.15} className="flex justify-center lg:col-span-5 lg:justify-end">
            <div className="relative mx-auto flex aspect-square w-full max-w-[400px] items-center justify-center">
              {/* Yellow Background */}
              <div className="absolute inset-0 m-4 aspect-square rounded-[28px] bg-yellow/40" />

              {/* Voucher Card */}
              <div className="absolute z-10 flex min-h-[220px] w-full overflow-hidden rounded-2xl bg-[#242424] text-white">

                {/* Main Voucher Content */}
                <div className="relative flex min-w-0 flex-1 flex-col justify-between overflow-hidden bg-[#242424] p-4 sm:p-5 lg:px-8">
                  {/* Black Background Shade */}
                  <div className="absolute inset-y-0 right-0 w-[60%] bg-black" />
                  <div className="relative flex h-12 w-28 items-center z-10">
                    <Image
                      src={assets.logo}
                      alt="Hive Hostels"
                      fill
                      className="object-contain"
                    />
                  </div>

                  <div className="relative z-10">
                    <p className="font-unbounded text-[36px] sm:text-[52px] font-bold leading-none text-yellow">
                      ₹1,000
                    </p>
                    <p className="mt-2 text-[16px] leading-none text-white/80">
                      Referral voucher · up to
                    </p>
                  </div>
                </div>

                {/* Voucher Stub */}
                <div className="flex w-[54px] shrink-0 items-center justify-center bg-gradient-to-r from-[#D0D0D0] to-[#E5E5E5] sm:w-[56px]">
                  <span className="-rotate-90 whitespace-nowrap text-[16px] font-bold uppercase tracking-[0.08em] text-black">
                    Refer · Earn
                  </span>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
