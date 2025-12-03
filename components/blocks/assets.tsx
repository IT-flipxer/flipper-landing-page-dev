import Image from "next/image";
import { Font } from "../ui/typography";
import { images } from "@/constants";
// import { } from "@/assets/images/"

export const Assets = () => {
  return (
    <section className="px-[5%] pt-10 lg:pt-20 lg:pb-8 bg-white" id="assets">
      <div className="mb-8 flex flex-col items-center gap-y-1 lg:gap-y-2">
        <Font
          size="lg"
          color="grey700"
          fontType="bricolage500"
          className="text-[20px]! lg:text-5xl!"
        >
          Comprehensive Asset Portfolio
        </Font>
        <Font
          fontType="satoshi500"
          color="grey500"
          size="xs"
          className="text-center text-[12px]! lg:text-base! md:px-[15%] lg:px-[28%]"
        >
          Trade a diverse range of digital assets with competitive naira rates
          and professional-grade execution across all major cryptocurrencies.
        </Font>
      </div>

      <main className="flex">
        <div
          className="grid grid-cols-2 bg-yellow-100 lg:flex-[0.7]"
          // style={
          //     backgroundImage:
          //       radial-gradient(circle at 120% 120%, #F3D889 0%, #F3D889 25%, transparent 26%),
          //       radial-gradient(circle at 120% 120%, #F8E7A0 0%, #F8E7A0 40%, transparent 41%),
          //       radial-gradient(circle at 120% 120%, #FFFACF 0%, #FFFACF 65%, transparent 66%);
          //   "
          //   }
          style={{
            // backgroundImage: `radial-gradient(circle at 120% 120%, #F3D889 0%, #F3D889 25%, transparent 26%),
            //         radial-gradient(circle at 120% 120%, #F8E7A0 0%, #F8E7A0 40%, transparent 41%),
            //         radial-gradient(circle at 120% 120%, #FFFACF 0%, #FFFACF 65%, transparent 66%);
            //         `,
            backgroundImage:
              "radial-gradient(circle at 120% 120%, #F3D889 0%, #F3D889 25%, transparent 26%)",
          }}
        >
          <div className="flex gap-x-3 items-center">
            <Image
              src={images.bitcoinIcon}
              style={{
                width: 30,
                height: 40,
              }}
              alt="Bitcoin icon"
            />
            <Font fontType="satoshi700">Bitcoin (BTC)</Font>
          </div>
          <div className="flex gap-x-3 items-center">
            <Image
              src={images.binanceIcon}
              style={{
                width: 30,
                height: 40,
              }}
              alt="Binance icon"
            />
            <Font fontType="satoshi700">Binance Coin (BNB)</Font>
          </div>
          <div className="flex gap-x-3 items-center">
            <Image
              src={images.tether}
              style={{
                width: 30,
                height: 40,
              }}
              alt="Tether icon"
            />
            <Font fontType="satoshi700">Tether (USDT)</Font>
          </div>
          <div className="flex gap-x-3 items-center">
            <Image
              src={images.cardanoIcon}
              style={{
                width: 30,
                height: 40,
              }}
              alt="Cardano Icon"
            />
            <Font fontType="satoshi700">Cardano (ADA)</Font>
          </div>
          <div className="flex gap-x-3 items-center">
            <Image
              src={images.usdcIcon}
              style={{
                width: 30,
                height: 40,
              }}
              alt="Usdc Icon"
            />
            <Font fontType="satoshi700">USD Coin (USDC)</Font>
          </div>
          <div className="flex gap-x-3 items-center">
            <Image
              src={images.solana}
              style={{
                width: 30,
                height: 40,
              }}
              alt="Solana Icon"
            />
            <Font fontType="satoshi700">Solana (SOL)</Font>
          </div>
          <div className="flex gap-x-3 items-center">
            <Image
              src={images.ethereumIcon}
              style={{
                width: 30,
                height: 40,
              }}
              alt="Ethereum Icon"
            />
            <Font fontType="satoshi700">Ethereum (ETH)</Font>
          </div>
        </div>

        <div
          className="
          lg:flex-[0.3]
          bg-[radial-gradient(circle_at_center,#fff6d9_0%,#fde5b5_40%,#f6c48c_70%,#efb67a_100%)]

          "
        ></div>
      </main>
    </section>
  );
};
