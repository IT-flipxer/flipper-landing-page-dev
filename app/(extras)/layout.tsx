import { Footer, NewsLetter, SimpleHeader } from "@/components/blocks";

const Layout = ({ children }: { children: React.ReactNode }) => {
  return (
    <main>
      <SimpleHeader />
      {children}
      <NewsLetter />
      <Footer />
    </main>
  );
};

export default Layout;
