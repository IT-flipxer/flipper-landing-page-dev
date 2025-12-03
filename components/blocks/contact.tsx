"use client";
import { inquiryTypes } from "@/constants";
import { Button } from "../ui/button";
import { FormInput, FormSelect } from "../ui/form";
import { StarSvg } from "../ui/icons";
import { Font } from "../ui/typography";
import ConnectBg from "@/assets/images/connect.webp";

export const ContactUs = () => {
  return (
    <section className="bg-white lg:px-[8%] lg:pt-24 lg:pb-36" id="contact">
      <div
        className="bg-primary600 py-24 lg:py-12 px-[5%] bg-no-repeat bg-size-[400px] md:bg-size-[500px] lg:bg-size-[700px] lg:rounded-[20px]
        lg:flex lg:gap-x-10
        "
        style={{
          backgroundImage: `url(${ConnectBg.src})`,
        }}
      >
        <aside className="lg:flex-1 lg:mt-auto lg:flex lg:flex-col lg:gap-y-24">
          <div className="w-full flex flex-col items-center justify-center lg:items-start gap-y-4">
            <Font
              fontType="bricolage500"
              color="white"
              // size="xl"
              className="text-[32px]! lg:text-5xl! text-center lg:text-left lg:hidden"
            >
              Connect With Our Team
            </Font>

            <div className="pr-[50%]">
              <Font
                fontType="bricolage500"
                color="white"
                // size="xl"
                className="lg:text-5xl! hidden lg:block"
              >
                Connect {"\n"}With Our
                {"\n"} Team
              </Font>
            </div>
            <div>
              <Font
                color="grey100"
                className="text-center text-sm! lg:text-left"
              >
                Ready to begin professional crypto trading?
              </Font>
              <Font color="grey100" className="text-center text-sm!">
                Our relationship managers are here to assist you.
              </Font>
            </div>
          </div>
          <div>
            <div className=" items-center justify-center hidden lg:flex lg:flex-col lg:items-start">
              <Font color="grey350" size="sm">
                You can also reach our relationship managers directly:
              </Font>
              <Font fontType="satoshi500" color="grey350" size="sm">
                email: admin@flipxer.com
              </Font>
            </div>
          </div>
        </aside>
        <main className="lg:flex-1">
          <form
            className="bg-[#1E222C] px-[5%] py-8 rounded-2xl my-12 lg:my-0 flex flex-col gap-y-7 isolate
            "
            style={{
              border: "1px solid transparent",
              borderRadius: "12px",
              backgroundImage: `
                      linear-gradient(#1E222C, #1E222C),
                      linear-gradient(180deg, #3F3F46 0%, #18181B 100%)
                    `,
              backgroundOrigin: "border-box",
              backgroundClip: "padding-box, border-box",
            }}
          >
            <div className="flex flex-col gap-y-4">
              <FormInput
                type="text"
                value={""}
                label="Full Name"
                placeholder="Enter your name"
              />

              <FormInput
                type="email"
                value={""}
                label="Work Email"
                placeholder="Enter your email"
              />

              <FormInput
                type="text"
                value={""}
                label="Company / Organization (Optional)"
                placeholder="e.g. Lagos Investment Partners Ltd"
              />

              <FormSelect
                name="inquiryType"
                label="Inquiry Type"
                placeholder="Select Inquiry Type"
                value={""}
                onChange={(val) => {
                  console.log(val);
                }}
                options={inquiryTypes}
              />

              <FormInput
                type="textarea"
                value={""}
                label="Message"
                placeholder="Please describe your trading requirements or inquiries..."
              />
            </div>

            <div className="flex flex-col items-center justify-center gap-y-2">
              <div className="flex items-center gap-x-1">
                <StarSvg />
                <Font color="grey450" size="sm">
                  We’ll get back to you within 24 hours
                </Font>
              </div>

              <div>
                <Button
                  text="Send Your Inquiry"
                  className="w-auto px-8! py-3 rounded-[10px]"
                />
              </div>
            </div>
          </form>

          <div className="flex flex-col items-center justify-center lg:hidden">
            <Font color="grey350" size="sm">
              You can also reach our relationship managers directly:
            </Font>
            <Font fontType="satoshi500" color="grey350" size="sm">
              email: admin@flipxer.com
            </Font>
          </div>
        </main>
      </div>
    </section>
  );
};
