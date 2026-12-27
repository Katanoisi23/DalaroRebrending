import { Services, Sky } from "@/components/home/intro";
import { Geography } from "@/components/home/map";
import { Hse, LicensesAndPartners, Partnership } from "@/components/home/middle";
import { Career, ContactsAndFooter } from "@/components/home/outro";
import { ProjectsShowcase } from "@/components/home/projects";
import { Trust } from "@/components/home/trust";
import { Stars } from "@/components/ui";

export default function Home() {
  return (
    <main>
      <Sky />
      <Services />
      <Trust />
      <div className="relative bg-ink text-cloud">
        <Stars top={-2254} />
        <ProjectsShowcase />
      </div>
      <LicensesAndPartners />
      <Hse />
      <Partnership />
      <div className="relative bg-ink">
        <Stars top={-9156} />
        <Geography />
        <Career />
      </div>
      <ContactsAndFooter />
    </main>
  );
}
