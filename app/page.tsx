import About from "@/components/About";
import Banner from "@/components/Banner";
import Experience from "@/components/Experience";
import Footer from "@/components/Footer";
import Projects from "@/components/Projects";
import { asset } from "@/lib/asset";

export default function Home() {
  return (
    <main
      className="h-full w-full bg-no-repeat"
      style={{ backgroundImage: `url(${asset("/LooperGroup2.png")})` }}
    >
      <div className="flex flex-col gap-20">
        <Banner />
        <About />
        <Experience />
        <Projects />
        <Footer />
      </div>
    </main>
  );
}
