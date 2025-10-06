import CompanionCard from "@/components/CompanionCard";
import CompanionList from "@/components/CompanionList";
import CTA from "@/components/CTA";
import { recentSessions } from "@/util/data";

export default function Home() {
  return (
    <main className="py-7">
      <h1 className="text-2xl font-bold px-14 max-sm:px-4">Dashboard</h1>
      
      <section className="home-section">
        <CompanionCard 
          id="1"
          name="Neura the Brainy Explorer"
          topic="Neural Network of the Brain"
          subject="Science"
          duration={45}
          color="#1ABC"
        />
        <CompanionCard 
          id="2"
          name="Countsy the Number Wizard"
          topic="Derivatives & Integrals"
          subject="Math"
          duration={30}
          color="#2ECC"
        />
        <CompanionCard 
          id="3"
          name="Verba the Vocabulary Builder"
          topic="Language"
          subject="English Literature"
          duration={30}
          color="#F39C12"
        />
      </section>

      <section className="flex flex-col md:flex-row gap-5 px-5 md:px-9 lg:px-14 pt-8 pb-4">
        <div className="w-full md:w-1/3 order-1 md:order-2">
          <CTA />
        </div>
        <div className="w-full md:w-2/3 order-2 md:order-1">
          <CompanionList 
            title= 'Recently completed sessions'
            companions= {recentSessions}
            classNames="w-full"
          />
        </div>
      </section>
    </main>
  );
}
