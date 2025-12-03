"use client";
import heroLeftBg from "@/assets/images/heroLeft.webp";
import heroLeftMobileBg from "@/assets/images/heroLeftMobile.webp";
import heroRightBg from "@/assets/images/heroRight.webp";
import heroRightMobileBg from "@/assets/images/heroLeftMobile.webp";
import dottedBg from "@/assets/images/dotted.png";
import ethereumBigBg from "@/assets/images/ethereumBig.webp";
import bitcoinsBg from "@/assets/images/bitcoins.webp";
import { useDeviceSizes } from "@/hooks";
import { useEffect, useState } from "react";
import { ShieldIcon } from "../ui/icons";
import { Font } from "../ui/typography";
import { Button } from "../ui/button";
import { scrollToSection } from "@/utils";

export const Banner = () => {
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
    <header
      style={{
        backgroundImage: `url(${isDesktop ? heroLeftBg.src : heroLeftMobileBg.src})`,
      }}
      className="min-h-dvh lg:min-h-dvh bg-left bg-size-[193px_464px] lg:bg-size-[546px_872px] bg-no-repeat"
    >
      <section
        style={{
          backgroundImage: `url(${isDesktop ? heroRightBg.src : heroRightMobileBg.src})`,
        }}
        className="min-h-dvh  bg-right bg-size-[193px_464px] lg:bg-size-[546px_872px] bg-no-repeat"
      >
        <section
          style={{
            backgroundImage: `url(${isDesktop ? dottedBg.src : ""})`,
          }}
          className="min-h-dvh  bg-left bg-size-[193px_464px] lg:bg-size-[303px_591px] bg-no-repeat"
        >
          <section
            style={{
              backgroundImage: `url(${ethereumBigBg.src})`,
            }}
            className="min-h-dvh  bg-no-repeat bg-size-[104px_107px] lg:bg-size-[174px] bg-bottom-left"
          >
            <section
              style={{
                backgroundImage: `url(${bitcoinsBg.src})`,
              }}
              className="min-h-dvh  bg-no-repeat bg-size-[170px_197px] lg:bg-size-[250px_315px] bg-bottom-right"
            >
              <main className="min-h-dvh flex flex-col items-center justify-center h-full lg:pt-12">
                <div className="px-[5%] flex flex-col gap-y-4 lg:gap-y-11 md:px-[15%] lg:px-[25%]">
                  <Font
                    fontType="bricolage700"
                    className="text-4xl! md:text-5xl! lg:text-7xl! text-center lg:leading-[72px]"
                  >
                    Unlock the Power of Seamless Trading with{" "}
                    <span className="text-primary">Flipxer</span>
                  </Font>

                  <Font
                    fontType="satoshi500"
                    className="text-base! md:text-lg! lg:text-2xl! text-center lg:px-[8%]"
                    color="grey500"
                  >
                    Experience the Flipxer difference and take your trading to
                    the next level with institutional-grade confidence
                  </Font>
                </div>

                <div className="flex flex-col lg:flex-row lg:gap-x-[18px] gap-y-[18px] mt-12 lg:mt-20">
                  <Button
                    text="Begin Trading Today"
                    className="w-60! px-8! py-3 rounded-[10px]"
                  />
                  <Button
                    text="or Contact Sales"
                    variant="secondary"
                    className="w-60! px-8! py-3 rounded-[10px]"
                    onClick={() => {
                      scrollToSection("contact");
                    }}
                  />
                </div>

                <div
                  className="flex items-center justify-center gap-x-2 bg-[rgba(24,48,106,0.08)] mt-14 lg:mt-20 lg:rounded-[10px]
                  px-[20%] lg:px-10 lg:py-5
                  "
                >
                  <ShieldIcon />

                  <Font
                    fontType="satoshi700"
                    color="grey500"
                    className="text-center"
                  >
                    Trusted by 500+ professionals and institutions across
                    Nigeria
                  </Font>
                </div>
              </main>
            </section>
          </section>
        </section>
      </section>
      {/*Bg 1*/}

      {/*{Bg2}*/}
    </header>
  );
};
