import Image, { StaticImageData } from "next/image";
import { Font } from "../ui/typography";
import { images } from "@/constants";

export const WhyResolve = () => {
  return (
    <section className="bg-background100 py-18" id="whyFlipxer">
      <header className="flex flex-col items-center gap-y-2 pb-9 px-12 lg:pb-12">
        <Font fontType="satoshi700">LEARN ABOUT</Font>
        <Font
          size="lg"
          color="grey700"
          fontType="bricolage500"
          className="text-[20px]! lg:text-4xl!"
        >
          Why Choose Flipxer
        </Font>
        <Font
          fontType="satoshi500"
          color="grey500"
          size="xs"
          className="text-[13px]! lg:text-base! text-center md:px-[20%] lg:px-[33%]"
        >
          Discover why we&apos;re the preferred OTC trading platform for serious
          investors and businesses in Nigeria
        </Font>
      </header>

      <main className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 bg-white mx-[10%] gap-y-9 lg:gap-y-12 lg:gap-x-14 py-9 rounded-[10px] px-1.5 items-start md:mx-[5%] lg:mx-[10%] lg:bg-transparent">
        <PointItem
          image={images.lightningIcon}
          title="Lightning-Fast Execution"
          subtitle="Execute your trades instantly with our
        advanced technology. Built for
        professionals who value speed and
        precision in every transaction."
        />
        <PointItem
          image={images.securityIcon}
          title="Advanced Security"
          subtitle="Your funds and digital assets are protected with enterprise-level security protocols, ensuring complete peace of mind for every transaction."
        />
        <PointItem
          image={images.liquidityIcon}
          title="Deep Liquidity &
          Competitive Rates"
          subtitle="Access ample market depth for large transactions with competitive rates."
        />
        <PointItem
          image={images.instantIcon}
          title="Instant Settlement &
          Withdrawal"
          subtitle="Complete your transactions and access your funds immediately. Our streamlined process ensures quick settlement and hassle-free withdrawals."
        />
        <PointItem
          image={images.supportIcon}
          title="24/7 Professional Support"
          subtitle="Our dedicated relationship managers provide round-the-clock assistance, ensuring you receive expert guidance whenever you need it."
        />
        <PointItem
          image={images.discreetIcon}
          title="Discreet & Confidential
          Trading"
          subtitle="Execute large-volume transactions with complete privacy. Your trading activities remain confidential and won't impact market prices."
        />
      </main>
    </section>
  );
};

export const PointItem = ({
  image,
  title,
  subtitle,
  imageAlt = "Image Alt",
}: {
  image: StaticImageData;
  imageAlt?: string;
  title: string;
  subtitle: string;
}) => {
  return (
    <div className="flex flex-col items-center justify-center gap-y-4">
      <Image
        alt={imageAlt}
        src={image}
        className="w-[34px] h-[34px] lg:w-[45px] lg:h-[45px]"
      />
      <Font
        fontType="bricolage500"
        className="text-center text-[18px] lg:text-2xl"
      >
        {title}
      </Font>
      <Font fontType="satoshi400" color="grey500" className="text-center">
        {subtitle}
      </Font>
    </div>
  );
};
