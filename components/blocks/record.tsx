import {
  BankIcon,
  EnterpriseIcon,
  InvestmentIcon,
  TradingIcon,
} from "../ui/icons";
import { Divider } from "../ui/misc";
import { Font } from "../ui/typography";

export const Record = () => {
  return (
    <section>
      <div
        className="bg-[linear-gradient(91.21deg,#18316C_1.03%,#0F1A35_53.85%)] py-20
        flex flex-col gap-y-9
        "
      >
        <div className="grid grid-cols-2 gap-y-10 md:grid-cols-4 px-[62px] lg:px-[20%]">
          <div className="flex flex-col items-center justify-center ">
            <Font
              fontType="bricolage500"
              className="text-4xl!"
              color="primary300"
            >
              500+
            </Font>
            <Font color="grey200" className="text-sm!">
              Active Traders
            </Font>
          </div>

          <div className="flex flex-col items-center justify-center">
            <Font
              fontType="bricolage500"
              className="text-4xl!"
              color="primary300"
            >
              $1B+
            </Font>
            <Font color="grey200" className="text-sm!">
              Volume Traded
            </Font>
          </div>
          <div className="flex flex-col items-center justify-center">
            <Font
              fontType="bricolage500"
              className="text-4xl!"
              color="primary300"
            >
              50+
            </Font>
            <Font color="grey200" className="text-sm!">
              Assets
            </Font>
          </div>
          <div className="flex flex-col items-center justify-center">
            <Font
              fontType="bricolage500"
              className="text-4xl!"
              color="primary300"
            >
              99.9%
            </Font>
            <Font color="grey200" className="text-sm!">
              uptime
            </Font>
          </div>
        </div>

        <div className="px-[12%] md:px-[15%] lg:px-[30%]">
          <Divider />
        </div>

        <div className="grid grid-cols-2 gap-y-10 lg:grid-cols-4 px-[4%] lg:px-[13%]">
          <div className="flex items-center justify-center gap-x-3">
            <EnterpriseIcon />
            <Font color="white" className="text-base!">
              Enterprise Clients
            </Font>
          </div>
          <div className="flex items-center justify-center gap-x-3">
            <BankIcon />
            <Font color="white" className="text-base!">
              Financial Institution
            </Font>
          </div>
          <div className="flex items-center justify-center gap-x-3">
            <InvestmentIcon />
            <Font color="white" className="text-base!">
              Investment Firms
            </Font>
          </div>
          <div className="flex items-center justify-center gap-x-3 ">
            <TradingIcon />
            <Font color="white" className="text-base!">
              Trading Partners
            </Font>
          </div>
        </div>
      </div>
    </section>
  );
};
