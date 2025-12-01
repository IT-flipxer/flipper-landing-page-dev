"use client";

import * as React from "react";
import { Font } from "../ui/typography";
import ManPressingPhone from "@/assets/images/manPressingPhone.webp";
import ManPressingPhoneMobile from "@/assets/images/manPressingPhoneMobile.webp";
import { useDeviceSizes } from "@/hooks";
import { Button } from "../ui/button";
import { useState, useEffect } from "react";

export function NewsLetter() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true);
  }, []);

  const { isDesktop } = useDeviceSizes();

  if (!mounted) {
    return null; // Or skeleton
  }

  return (
    <section>
      <div
        className="min-h-[255px] w-full bg-background bg-cover bg-no-repeat md:bg-cover md:min-h-[280px] lg:min-h-[450px] px-[5%] mb-40 lg:mb-28"
        style={{
          // backgroundImage: isMobile
          //   ? `url(${ManPressingPhoneMobile.src})`
          //   : `url(${ManPressingPhone.src})`,
          backgroundImage: `url(${isDesktop ? ManPressingPhone.src : ManPressingPhoneMobile.src})`,
          // backgroundPositionX: isMobile ? -200 : 0,
          backgroundPosition: "top center",
          // backgroundSize: "100%",
          // backgroundSize: "100",
        }}
      >
        <div
          className="
        bg-[linear-gradient(92.23deg,#18316C_1.88%,#0F1A35_70.19%)] shadow-[0px_11px_51.5px_rgba(0,0,0,0.1)] rounded-[10px]
        relative top-40 lg:top-64
        py-10 px-8
        flex flex-col gap-y-5 lg:flex-row lg:py-24 lg:px-[7%] lg:gap-x-20 lg:rounded-[20px]
        "
        >
          <div className="flex flex-col items-center justify-center px-[6%] lg:px-0  lg:items-start lg:flex-1 gap-y-1 lg:gap-y-2">
            <Font
              fontType="bricolage500"
              color="white"
              size="xl"
              className="lg:text-4xl"
            >
              Stay Updated
            </Font>
            <div className="gap-y-2 flex flex-col items-center justify-center lg:items-start">
              <Font
                fontType="satoshi500"
                color="grey900"
                className="text-center lg:text-left lg:text-sm"
              >
                Join 5,000+ professionals receiving Resolve’s weekly liquidity
                outlook.
              </Font>
              <Font
                fontType="satoshi400"
                className="text-center lg:text-left lg:text-sm"
                color="grey900"
                size="sm"
              >
                No spam—just actionable market intelligence and trading windows
                that matter.
              </Font>
            </div>
          </div>
          <div className="bg-primary600 lg:bg-transparent rounded-[10px] p-6 lg:flex-1">
            <form className="flex flex-col gap-y-3 lg:flex-row lg:bg-white lg:border-8 lg:border-white lg:rounded-2xl">
              <input
                type="email"
                placeholder="Enter your email"
                className="bg-[#e5e5e5] rounded-[5px] lg:rounded-[10px] px-3.5 py-3 lg:flex-1 lg:rounded-tr-none lg:rounded-br-none
                outline-primary font-satoshi400 placeholder:italic
                "
              />
              <Button
                text="Subscribe Now"
                variant="primary"
                fullWidth
                className="flex-[0.5]! lg:rounded-tl-none! lg:rounded-bl-none! lg:rounded-tr-[10px]! lg:rounded-br-[10px]!"
              />
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
