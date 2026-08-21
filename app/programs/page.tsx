import { Page } from "@/components/Page";
import { CTA } from "@/components/CTA";
import { SectionHeading } from "@/components/SectionHeading";
import { ProgramsFilterGrid } from "@/components/ProgramsFilterGrid";
import { SDGMatrix } from "@/components/SDGMatrix";
import { ProgramsService } from "@/lib/services";

export default async function Programs() {
  const programList = await ProgramsService.getPublished();

  return (
    <Page>
      <section className="page-head">
        <span className="eyebrow">Strategic Interventions</span>
        <h1>Focused programs. Measurable outcomes.</h1>
        <p>
          SURID Bangladesh operates structured, high-impact programs designed to address acute challenges while nurturing long-term sustainable growth.
        </p>
      </section>

      <section className="section">
        <SectionHeading
          eyebrow="Program Portfolio"
          title="Designed around community needs and sustainable futures."
          description="Filter or search our active program tracks across ecological preservation, youth empowerment, and resilient livelihoods."
        />
        <ProgramsFilterGrid initialPrograms={programList} />
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <SDGMatrix />
      </section>

      <CTA />
    </Page>
  );
}
