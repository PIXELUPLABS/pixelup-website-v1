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
          {/* This row's own p-5 insets main's right edge from the true
              viewport edge — BlogList/BlogFaq are fine keeping that inset,
              but Footer shouldn't have it. desk:-mr-5 (the row's p-5)
              cancels just that, on this wrapper only, so Footer fills it via
              its own w-full — no change needed to Footer itself. */}
          <div className="-mx-4 -mb-4 desk:-mr-5 desk:-mb-5 desk:-ml-4">
            <Footer />
          </div>
        </main>
      </div>
    </BlogFilterProvider>
  );
}
