import type { Metadata } from "next";
import { ClientReviews } from "@/components/ClientReviews";
import { BlogFaq } from "@/components/blog/BlogFaq";
import { BlogFilterProvider } from "@/components/blog/BlogFilterContext";
import { BlogList } from "@/components/blog/BlogList";
import { BlogSidebar } from "@/components/blog/BlogSidebar";
import { Footer } from "@/components/Footer";
import { pixelupFaqSchema } from "@/lib/case-studies";
import { getBlogPosts } from "@/sanity/lib/blog-data";
import { blogCategories } from "@/sanity/lib/blog-utils";
import { withOpenGraph } from "@/lib/open-graph";

const metadata: Metadata = {
  title: "Blog - PIXELUP LABS",
  description:
    "Insights on brand, product and website design from the PIXELUP LABS team.",
  alternates: { canonical: "/blog" },
};

export const generateMetadata = withOpenGraph(metadata, "/blog");

export default async function BlogPage() {
  const posts = await getBlogPosts();

  return (
    <BlogFilterProvider>
      <div className="relative flex flex-col gap-8 p-4 desk:flex-row desk:items-start desk:gap-0 desk:p-5">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(pixelupFaqSchema) }}
        />
        <BlogSidebar categories={blogCategories(posts)} />
        {/* Divider between the aside and content columns, same treatment as the homepage. */}
        <div
          aria-hidden="true"
          className="hidden desk:mx-4 desk:-my-5 desk:block desk:self-stretch desk:border-l-[0.5px] desk:border-hairline"
        />
        <main className="flex min-w-0 flex-1 flex-col gap-8">
          <BlogList posts={posts} />
          <ClientReviews className="-mb-8" />
          <BlogFaq />
        </main>
      </div>
      {/* Full width below the row: the sticky sidebar ends where it starts. */}
      <Footer />
    </BlogFilterProvider>
  );
}
