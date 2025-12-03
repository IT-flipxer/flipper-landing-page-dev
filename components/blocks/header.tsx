"use client";

import { images } from "@/constants";
import Image from "next/image";
import { HamburgerIcon } from "../ui/icons";
import { Button } from "../ui/button";
import { Font } from "../ui/typography";
import { useSectionObserver } from "@/hooks";
import { useState } from "react";
import { Modal } from "../ui/misc";
import { scrollToSection } from "@/utils";

export const Header = () => {
  const sectionIds = ["whyFlipxer", "assets", "faq"];
  const activeId = useSectionObserver(sectionIds);

  const getSectionName = (id: string) => {
    switch (id) {
      case "whyFlipxer":
        return "Why Flipxer";

      case "assets":
        return "Assets";

      case "faq":
        return "FAQ";

      default:
        return "";
    }
  };

  const [showModal, setShowModal] = useState(false);

  return (
    <header
      // className="bg-background/10 backdrop-blur-[12.5px]"
      className="fixed z-20 w-full bg-background
      backdrop-blur-md"
    >
      <main className="px-[22px] lg:px-18 py-[15px] flex flex-row justify-between items-center">
        <section className="flex flex-row gap-x-2 items-start">
          <Image
            src={images.logo}
            alt="Flipxer icon"
            className="w-[22px] h-[22px] lg:w-[34px] lg:h-[34px]"
          />
          <Image
            src={images.brandName}
            alt="Flipxer"
            className="w-16 h-[22px]  lg:w-24 lg:h-8 mt-1"
          />
        </section>

        <nav className="hidden lg:flex bg-[rgba(243,243,243,1)] py-2 px-4 rounded-[10px] gap-x-6 items-center">
          {sectionIds.map((id) => (
            <a
              key={id}
              href={`#${id}`}
              className={`capitalize transition ${
                activeId === id ? "bg-white rounded-md" : ""
              } px-[9px] py-[5px]`}
            >
              <Font size="sm">{getSectionName(id)}</Font>
            </a>
          ))}

          {/*<a
            className="px-[9px] py-[5px] "
            href="#whyFlipxer"
          >
          </a>
          <a className="px-[9px] py-[5px]" href="#assets">
            <Font size="sm">Assets</Font>
          </a>
          <a className="px-[9px] py-[5px]" href="#faq">
            <Font size="sm">FAQ</Font>
          </a>*/}
        </nav>

        <section>
          <div className="hidden lg:block">
            <Button
              text="Contact Us"
              className="w-auto px-8! py-3 rounded-[10px]"
              onClick={() => {
                scrollToSection("contact");
              }}
            />
          </div>
          <button
            className="lg:hidden"
            onClick={() => setShowModal(!showModal)}
          >
            <HamburgerIcon />
          </button>
        </section>
      </main>

      <div className="px-[10%] lg:px-[13%]">
        <div
          className="border-b-[0.5px] border-solid [border-image:linear-gradient(90deg,rgba(63,63,63,0.08),rgba(113,113,113,1),rgba(63,63,63,0.08))_1]
      backdrop-blur-[25px] shadow lg:backdrop-blur-none w-full
      "
        ></div>
      </div>

      <Modal
        open={showModal}
        canCancel
        cancelFn={() => setShowModal(false)}
        content={
          <div className="px-10 flex flex-col gap-y-3">
            {sectionIds.map((id) => (
              <a
                key={id}
                href={`#${id}`}
                className={`capitalize transition ${
                  activeId === id ? "bg-white rounded-md" : ""
                } px-[9px] py-[5px]`}
                onClick={() => setShowModal(false)}
              >
                <Font size="sm">{getSectionName(id)}</Font>
              </a>
            ))}
            <Button
              text="Contact Us"
              className="w-auto px-8! py-3 rounded-[10px]"
            />
          </div>
        }
      />
    </header>
  );
};

export const SimpleHeader = () => {
  return (
    <header
      // className="bg-background/10 backdrop-blur-[12.5px]"
      className="fixed z-20 w-full bg-background
      backdrop-blur-md"
    >
      <main className="px-[22px] lg:px-18 py-[15px] flex flex-row justify-between items-center">
        <section className="flex flex-row gap-x-2 items-start">
          <Image
            src={images.logo}
            alt="Flipxer icon"
            className="w-[22px] h-[22px] lg:w-[34px] lg:h-[34px]"
          />
          <Image
            src={images.brandName}
            alt="Flipxer"
            className="w-16 h-[22px]  lg:w-24 lg:h-8 mt-1"
          />
        </section>

        {/*<section>
          <div className="hidden lg:block">
            <Button
              text="Contact Us"
              className="w-auto px-8! py-3 rounded-[10px]"
              onClick={() => {
                scrollToSection("contact");
              }}
            />
          </div>
          <button
            className="lg:hidden"
            onClick={() => setShowModal(!showModal)}
          >
            <HamburgerIcon />
          </button>
        </section>*/}
      </main>

      <div className="px-[10%] lg:px-[13%]">
        <div
          className="border-b-[0.5px] border-solid [border-image:linear-gradient(90deg,rgba(63,63,63,0.08),rgba(113,113,113,1),rgba(63,63,63,0.08))_1]
      backdrop-blur-[25px] shadow lg:backdrop-blur-none w-full
      "
        ></div>
      </div>
    </header>
  );
};
/* Frame 24 */
