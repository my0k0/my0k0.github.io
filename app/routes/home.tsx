import { About } from "~/components/layouts/About";
import { Contact } from "~/components/layouts/Contact";
import { Experiences } from "~/components/layouts/Experiences";
import { Footer } from "~/components/layouts/Footer";
import { Hero } from "~/components/layouts/Hero";
import { Navbar } from "~/components/layouts/Nav";
import { Skills } from "~/components/layouts/Skills";
import userData from "~/content/data/user.json";
import type { Route } from "./+types/home";

export function meta({}: Route.MetaArgs) {
  const url = userData.websites.portfolio;
  const title = `${userData.name} - ${userData.title}`;
  const description = `Personal landing page of ${userData.name} - ${userData.title} with ${userData.yearsOfExperience} years of experience in full-stack development, TypeScript, React, and modern web technologies.`;

  return [
    { title },
    { name: "description", content: description },
    { property: "og:url", content: url },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:type", content: "website" },
    { name: "twitter:title", content: title },
    { name: "twitter:description", content: description },
  ];
}

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Experiences />
      <Contact />
      <Footer />
    </>
  );
}
