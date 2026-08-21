import { Page } from "@/components/Page";
import { CTA } from "@/components/CTA";
import { SectionHeading } from "@/components/SectionHeading";
import { ProjectsFilterGrid } from "@/components/ProjectsFilterGrid";
import { DistrictFootprint } from "@/components/DistrictFootprint";
import { ProjectsService } from "@/lib/services";

export default async function Projects() {
  const projectList = await ProjectsService.getAll();

  return (
    <Page>
      <section className="page-head">
        <span className="eyebrow">On the Ground</span>
        <h1>From priorities to measurable action.</h1>
        <p>
          Discover SURID Bangladesh&apos;s active and completed initiatives across the country, documented with transparent milestones and real community outcomes.
        </p>
      </section>

      <section className="section">
        <SectionHeading
          eyebrow="Active Initiatives"
          title="Where purpose meets tangible impact."
          description="Every project is tracked with rigorous accountability and community involvement from inception to completion."
        />
        <ProjectsFilterGrid initialProjects={projectList} />
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <DistrictFootprint />
      </section>

      <CTA />
    </Page>
  );
}
