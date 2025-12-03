import Image from "next/image";
import { Font } from "../ui/typography";
import { images } from "@/constants";
import orangeAssetBg from "@/assets/images/assetsBg.webp";
// import { } from "@/assets/images/"

export const Assets = () => {
  return (
    <section
      className="px-[5%] lg:px-[12%] pt-10 lg:pt-20 lg:pb-8 bg-white"
      id="assets"
    >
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

      <main className="flex flex-col-reverse lg:flex-row items-end">
        <div
          // style={
          //     backgroundImage:
          //       radial-gradient(circle at 120% 120%, #F3D889 0%, #F3D889 25%, transparent 26%),
          //       radial-gradient(circle at 120% 120%, #F8E7A0 0%, #F8E7A0 40%, transparent 41%),
          //       radial-gradient(circle at 120% 120%, #FFFACF 0%, #FFFACF 65%, transparent 66%);
          //   "
          //   }
          // style={{
          //   // backgroundImage: `radial-gradient(circle at 120% 120%, #F3D889 0%, #F3D889 25%, transparent 26%),
          //   //         radial-gradient(circle at 120% 120%, #F8E7A0 0%, #F8E7A0 40%, transparent 41%),
          //   //         radial-gradient(circle at 120% 120%, #FFFACF 0%, #FFFACF 65%, transparent 66%);
          //   //         `,
          //   backgroundImage:
          //     "radial-gradient(circle at 120% 120%, #F3D889 0%, #F3D889 25%, transparent 26%)",
          // }}
          style={{
            backgroundImage: `url(${orangeAssetBg.src})`,
          }}
          className="grid grid-cols-2 bg-yellow-100 px-5 md:px-[90px] gap-x-0 lg:px-[120px] py-14 lg:py-28 lg:flex-[0.6] bg-size-[100%_100%] bg-no-repeat w-full lg:rounded-tl-[20px]
          lg:rounded-bl-[20px] lg:rounded-br-none
          rounded-br-[10px] rounded-bl-[10px] gap-y-9
          lg:h-[557px]
          "

          // className="min-h-dvh  bg-no-repeat bg-size-[104px_107px] lg:bg-size-[174px] bg-bottom-left"
        >
          <div className="flex gap-x-3 items-center">
            <Image
              src={images.bitcoinIcon}
              className="w-7 h-7"
              alt="Bitcoin icon"
            />
            <Font fontType="satoshi700" size="sm">
              Bitcoin (BTC)
            </Font>
          </div>
          <div className="flex gap-x-3 items-center">
            <Image
              src={images.binanceIcon}
              className="w-7 h-7"
              alt="Binance icon"
            />
            <Font fontType="satoshi700" size="sm">
              Binance Coin (BNB)
            </Font>
          </div>
          <div className="flex gap-x-3 items-center">
            <Image src={images.tether} className="w-7 h-7" alt="Tether icon" />
            <Font fontType="satoshi700" size="sm">
              Tether (USDT)
            </Font>
          </div>
          <div className="flex gap-x-3 items-center">
            <Image
              src={images.cardanoIcon}
              className="w-7 h-7"
              alt="Cardano Icon"
            />
            <Font fontType="satoshi700" size="sm">
              Cardano (ADA)
            </Font>
          </div>
          <div className="flex gap-x-3 items-center">
            <Image src={images.usdcIcon} className="w-7 h-7" alt="Usdc Icon" />
            <Font fontType="satoshi700" size="sm">
              USD Coin (USDC)
            </Font>
          </div>
          <div className="flex gap-x-3 items-center">
            <Image src={images.solana} className="w-7 h-7" alt="Solana Icon" />
            <Font fontType="satoshi700" size="sm">
              Solana (SOL)
            </Font>
          </div>
          <div className="flex gap-x-3 items-center">
            <Image
              src={images.ethereumIcon}
              className="w-7 h-7"
              alt="Ethereum Icon"
            />
            <Font fontType="satoshi700" size="sm">
              Ethereum (ETH)
            </Font>
          </div>
        </div>

        <div
          className="
          lg:flex-[0.4]

          "
        >
          <Image
            src={images.sunsetMobile}
            alt="Bitcoin Umbrella"
            className="h-[406px]  rounded-t-2xl rounded-tr-2xl lg:hidden"
          />
          <Image
            src={images.sunset}
            alt="Bitcoin Umbrella"
            className="h-[614px] rounded-tr-2xl rounded-br-2xl hidden lg:block"
          />
        </div>
      </main>
    </section>
  );
};
