import {
  Assets,
  Banner,
  ContactUs,
  FAQ,
  Footer,
  Header,
  NewsLetter,
  Record,
  WhyFlipxer,
} from "@/components/blocks";

export default function Home() {
  return (
    <main className="scroll-smooth">
      {/*Header*/}
      <Header />
      {/*Banner*/}
      <Banner />
      {/*Record*/}
      <Record />
      {/*Why Flipxer*/}
      <WhyFlipxer />
      {/*Asset*/}
      <Assets />
      {/*FAQ*/}
      <FAQ />
      {/*Contact Us*/}
      <ContactUs />
      {/*NewsLetter*/}
      <NewsLetter />
      {/*Footer*/}
      <Footer />
    </main>
  );
}
