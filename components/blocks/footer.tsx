import * as React from "react";
import Image from "next/image";
import { images } from "@/constants";
import { Font } from "../ui/typography";
import { Divider2 } from "../ui/misc";
import Link from "next/link";

export function Footer() {
  return (
    <footer className="bg-background  pt-12 pb-8">
      <div className="flex flex-col justify-center items-center gap-y-5">
        <Image src={images.logo} alt="Flipxer" width={58} height={58} />
        <div className="flex flex-row justify-center gap-x-12 md:gap-x-16">
          <Link href={"terms-of-service"}>
            <Font color="grey500" size="xs">
              Terms of Service
            </Font>
          </Link>
          <Link href={"privacy-policy"}>
            <Font color="grey500" size="xs">
              Privacy Policy
            </Font>
          </Link>
          <Link href={"risk-disclosure"}>
            <Font color="grey500" size="xs">
              Risk Disclosure
            </Font>
          </Link>
        </div>

        <div className="px-[15%] md:px-[25%] lg:px-[30%] w-full md:py-2.5 lg:py-5">
          <Divider2 />
        </div>

        <div className="flex flex-col items-center justify-center px-[9%] lg:px-0">
          <div className="flex flex-col items-center justify-center lg:flex-row lg:gap-x-1">
            <Font fontType="satoshi700">
              &copy; 2025 WHITEROCK TECHNOLOGIES.
            </Font>
            <Font fontType="satoshi700">All Rights Reserved.</Font>
          </div>

          <div className="mt-7">
            <Font className="text-center" color="grey800" size="sm">
              Trading digital assets and other financial products has risks and
              may not be right for everyone. Resolve helps you make trades but
              does not offer financial advice.
            </Font>
          </div>
        </div>
      </div>
    </footer>
  );
}
