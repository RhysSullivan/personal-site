import type { APIRoute, GetStaticPaths } from "astro";
import { getCollection } from "astro:content";
import { generateOgImage } from "../../lib/og";
import { description as conjecturesDescription } from "../../data/conjectures";
import { SPACE_FINDS } from "../../data/slop-space";

export const getStaticPaths: GetStaticPaths = async () => {
  const blog = await getCollection("blog");
  const ideas = await getCollection("ideas");
  const projects = await getCollection("projects");
  const photos = await getCollection("photos");

  const pages = [
    { slug: "index", title: "Rhys Sullivan", description: "Founder @ executor.sh", type: "home" },
    { slug: "blog", title: "Blog", description: "", type: "section" },
    { slug: "ideas", title: "Ideas", description: "", type: "section" },
    { slug: "notes", title: "Notes", description: "", type: "section" },
    { slug: "projects", title: "Projects", description: "", type: "section" },
    { slug: "photos", title: "Space Photos", description: "", type: "section" },
    ...blog.map((post) => ({ slug: `blog/${post.slug}`, title: post.data.title, description: post.data.description, type: "blog" })),
    ...ideas.map((idea) => ({ slug: `ideas/${idea.slug}`, title: idea.data.title, description: idea.data.description, type: "idea" })),
    ...projects.map((project) => ({ slug: `projects/${project.slug}`, title: project.data.title, description: project.data.description, type: "project" })),
    ...photos.map((photo) => ({ slug: `photos/${photo.slug}`, title: photo.data.title, description: "", type: "photo" })),
    { slug: "slop", title: "Slop", description: "ideas that i explore with claude that i have confidence enough in to post, but not enough confidence in to stand by.", type: "section" },
    { slug: "slop/space-hunt", title: "Slop", description: "ideas that i explore with claude that i have confidence enough in to post, but not enough confidence in to stand by.", type: "section" },
    { slug: "slop/conjectures", title: "Conjectures", description: conjecturesDescription, type: "slop" },
    ...SPACE_FINDS.map((item) => ({ slug: `slop/${item.slug}`, title: item.title, description: item.summary, type: "slop" })),
  ];

  return pages.map(({ slug, title, description, type }) => ({
    params: { slug },
    props: { title, description, type },
  }));
};

export const GET: APIRoute = async ({ props }) => {
  const png = await generateOgImage(props.title, props.description, props.type);
  return new Response(new Uint8Array(png), {
    headers: { "Content-Type": "image/png" },
  });
};
