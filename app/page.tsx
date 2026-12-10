import { AppBar } from "@/components/AppBar";
import { Footer } from "@/components/Footer";
import { Home } from "@/components/Home";
import { SOURCE_URL, STATS, SUMMARIES } from "@/lib/reviews";

export default function Page() {
  return (
    <>
      <a href="#browse" className="skip-link">Skip to reviews</a>
      <AppBar />
      <main id="main">
        <Home companies={SUMMARIES} stats={STATS} source={SOURCE_URL} />
      </main>
      <Footer source={SOURCE_URL} />
    </>
  );
}
