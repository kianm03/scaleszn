
import Hero from "@/components/Hero";
import OfferDetails from "@/components/OfferDetails";
import CriticalWindow from "@/components/CriticalWindow";
import Listicle from "@/components/Listicle";
import BuyBox from "@/components/BuyBox";
import HowTo from "@/components/HowTo";
import CommunitySection from "@/components/CommunitySection";
import InsideJournal from "@/components/InsideJournal";
import FAQ from "@/components/FAQ";

export default function Home() {
  return (
    <main>
      <Hero />
      <OfferDetails />
      <CriticalWindow />
      <Listicle />
      <BuyBox />
      <HowTo />
      <CommunitySection />
      <InsideJournal />
      <FAQ />
    </main>
  );
}
