import type { Metadata } from "next";
import { completedAppProjects } from "../data";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = completedAppProjects.find((p) => p.slug === slug);

  if (!project) {
    return {
      title: "App Not Found | Grow Tech Digital Solutions",
      description: "The requested mobile application could not be found.",
    };
  }

  const fullTitle = `${project.title} ${project.highlightTitle}`.trim();
  const appImage = `/app-images/${project.imageSrc || project.iconSrc}`;

  return {
    title: `${fullTitle} — Android App Download & Features | Grow Tech`,
    description:
      project.description ||
      `Explore ${fullTitle}, a custom mobile application built by Grow Tech Digital Solutions in Kolkata.`,
    keywords: [
      fullTitle,
      project.highlightTitle,
      project.appCategory || "Android App",
      "Grow Tech Mobile App",
      "Flutter Android App India",
    ],
    alternates: {
      canonical: `/portfolio/app/${slug}`,
    },
    openGraph: {
      title: `${fullTitle} | Grow Tech App Studio`,
      description:
        project.description ||
        `Download and explore ${fullTitle} by Grow Tech Digital Solutions.`,
      url: `https://digitalsolutions.thegrowtech.in/portfolio/app/${slug}`,
      images: [
        {
          url: appImage,
          alt: fullTitle,
        },
      ],
    },
  };
}

export default function AppDetailsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
