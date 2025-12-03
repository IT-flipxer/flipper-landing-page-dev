"use client";
import redBg from "@/assets/images/redBg.webp";
import redBgMobile from "@/assets/images/redBgMobile.webp";
import blueBg from "@/assets/images/blueBg.webp";
import blueBgMobile from "@/assets/images/blueBgMobile.webp";
import { Font } from "../ui/typography";
import { useDeviceSizes } from "@/hooks";
import { faqLovs } from "@/constants";
import { useState, useEffect } from "react";
import { CloseIcon, PlusIcon } from "../ui/icons";

export const FAQ = () => {
  const { isDesktop } = useDeviceSizes();

  const [activeCategory, setActiveCategory] = useState(1);

  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true);
  }, []);

  if (!mounted) {
    return null; // Or skeleton
  }

  return (
    <section className="lg:mb-10" id="faq">
      <section
        style={{
          backgroundImage: `url(${isDesktop ? blueBg.src : blueBgMobile.src})`,
        }}
        className="bg-size-[306px] bg-top-right lg:bg-size-[450px] bg-no-repeat lg:bg-left"
      >
        <section
          style={{
            backgroundImage: `url(${isDesktop ? redBg.src : redBgMobile.src})`,
            // height: "951px",
          }}
          className="bg-size-[306px] bg-bottom-left  lg:bg-size-[450px] bg-no-repeat lg:bg-position-[100%_120%]
          px-[5%] lg:px-[7%] py-16 lg:pb-0
          "
        >
          {/*FAQ Main Container*/}
          <main className="border-[5px] lg:border-15 border-white rounded-[10px] lg:rounded-3xl bg-white ">
            <div className="bg-grey550 px-3.5 py-10 lg:py-20 lg:px-[10%] rounded-[10px] lg:rounded-3xl">
              <header className="flex flex-col items-center border-b-[3px] border-white gap-y-2 pb-9 lg:pb-12">
                <Font
                  size="lg"
                  color="grey700"
                  fontType="bricolage500"
                  className="text-[20px]! lg:text-4xl!"
                >
                  Frequently Asked Questions (FAQ)
                </Font>
                <Font
                  fontType="satoshi500"
                  color="grey500"
                  size="xs"
                  className="text-[13px]! lg:text-base! text-center"
                >
                  Get quick answers to questions asked by people like you
                </Font>
              </header>

              <main>
                {faqLovs.map((faq) => (
                  <div key={faq.id} className="border-b-3 border-grey650">
                    <div className="flex flex-row justify-between items-center py-8">
                      <Font fontType="satoshi700">{faq.category}</Font>
                      <button
                        className="pr-1 cursor-pointer"
                        onClick={() => {
                          if (activeCategory === faq.id) {
                            setActiveCategory(0);
                          } else {
                            setActiveCategory(faq.id);
                          }
                        }}
                      >
                        {activeCategory === faq.id ? (
                          <CloseIcon />
                        ) : (
                          <PlusIcon />
                        )}
                      </button>
                    </div>
                    {activeCategory == faq.id && (
                      <div className="px-3 lg:px-6 flex flex-col gap-y-6 pb-3">
                        {faq.qa.map((qa, index) => (
                          <div
                            key={qa.question}
                            className={`${index < faq.qa.length - 1 ? "border-b border-grey650" : ""}
                            flex flex-col gap-y-3 pb-6
                            `}
                          >
                            <Font fontType="satoshi700" color="grey400">
                              {qa.question}
                            </Font>
                            <Font color="grey400">{qa.answer}</Font>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </main>
            </div>
          </main>
        </section>
      </section>
    </section>
  );
};
