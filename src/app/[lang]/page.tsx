import { Hero } from "@/components/home/Hero";
import { Services } from "@/components/home/Services";
import { Portfolio } from "@/components/home/Portfolio";
import { Process } from "@/components/home/Process";
import { Contact } from "@/components/home/Contact";

export default function Home() {
  return (
    <div className="flex flex-col w-full">
      <Hero />
      <Portfolio />
      <Services />
      <Process />
      <Contact />
    </div>
  );
}
