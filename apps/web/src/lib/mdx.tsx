import type { ComponentProps } from "react";
import { MDXRemote } from "next-mdx-remote/rsc";
import type { MDXComponents } from "mdx/types";
import remarkGfm from "remark-gfm";
import rehypeSlug from "rehype-slug";
import rehypeAutolinkHeadings from "rehype-autolink-headings";
import rehypePrettyCode from "rehype-pretty-code";
import Link from "next/link";
import { RenderPipelineDiagram } from "@/components/diagrams/render-pipeline-diagram";
import { PropertyCostPaths } from "@/components/diagrams/property-cost-paths";
import { StageTransformation } from "@/components/diagrams/stage-transformation";
import { DayLink } from "@/components/day-link";

const prettyCodeOptions = {
  theme: "vesper",
  keepBackground: true,
};

const mdxComponents: MDXComponents = {
  a: ({ href = "", children, ...props }: ComponentProps<"a">) => {
    const isInternal = href.startsWith("/") || href.startsWith("#");
    if (isInternal) {
      return (
        <Link href={href} {...props}>
          {children}
        </Link>
      );
    }
    return (
      <a href={href} target="_blank" rel="noreferrer noopener" {...props}>
        {children}
      </a>
    );
  },
  RenderPipelineDiagram,
  PropertyCostPaths,
  StageTransformation,
  DayLink,
};

export function Mdx({ source }: { source: string }) {
  return (
    <MDXRemote
      source={source}
      components={mdxComponents}
      options={{
        mdxOptions: {
          remarkPlugins: [remarkGfm],
          rehypePlugins: [
            rehypeSlug,
            [
              rehypeAutolinkHeadings,
              {
                behavior: "prepend",
                properties: { className: ["anchor"], ariaHidden: true, tabIndex: -1 },
                content: { type: "text", value: "# " },
              },
            ],
            [rehypePrettyCode, prettyCodeOptions],
          ],
        },
      }}
    />
  );
}
