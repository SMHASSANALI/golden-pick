import Header from "./Header";
import Footer from "./Footer";
import MobileCallBar from "./MobileCallBar";

export default function PageShell({ transparent = true, children }) {
  return (
    <div className="flex flex-1 flex-col bg-white pb-16 sm:pb-0">
      <Header transparent={transparent} />
      <main className={`flex flex-1 flex-col ${transparent ? "" : "pt-16"}`}>{children}</main>
      <Footer />
      <MobileCallBar />
    </div>
  );
}
