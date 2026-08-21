import { Page } from "@/components/Page";
import { CTA } from "@/components/CTA";
import { SectionHeading } from "@/components/SectionHeading";
import { NewsFilterGrid } from "@/components/NewsFilterGrid";
import { PostsService } from "@/lib/services";

export default async function News() {
  const postList = await PostsService.getAll();

  return (
    <Page>
      <section className="page-head">
        <span className="eyebrow">News & Editorial</span>
        <h1>Stories of change from across Bangladesh.</h1>
        <p>
          Discover updates from our field operations, community voices, volunteer initiatives, and policy insights.
        </p>
      </section>

      <section className="section">
        <SectionHeading
          eyebrow="Latest Dispatches"
          title="Insights directly from our community programs."
          description="Filter or search real stories of resilience, innovation, and partnership from every division we serve."
        />
        <NewsFilterGrid initialPosts={postList} />
      </section>

      <CTA />
    </Page>
  );
}
