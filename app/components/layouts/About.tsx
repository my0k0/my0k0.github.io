import { motion } from "framer-motion";
import * as userData from "~/content/data/user.json";
import { Badge } from "../ui/Badge";

export function About() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      id="about"
      className="max-w-6xl mx-auto min-h-screen overflow-hidden grid grid-cols-1 place-content-center md:grid-cols-2 gap-10 bg-surface-container-low px-8 pt-20 pb-4"
    >
      <div className="space-y-8 flex-1 text-on-background">
        <h2 className="text-headline-lg-mobile sm:text-headline-lg text-on-background">
          Personal Story
        </h2>

        <div className="space-y-5">
          <p className="text-body-md">
            With over 3+ years in software engineering, I bridge the gap between
            low-level system performance and intuitive human interfaces. My
            journey in the digital space has given me a deep appreciation for
            both structural backend precision and front-end usability.
          </p>
          <p className="text-body-md">
            I believe that great applications aren’t just built on robust,
            scalable architectures, but on the seamless interactions users feel
            with every click. To me, performance and clean code are foundational
            to delivering an exceptional user experience.
          </p>
          <p className="text-body-md">
            From engineering high-throughput microservices to refining front-end
            workflows down to the millisecond, I partner with forward-thinking
            teams to build scalable, production-ready web platforms that are
            built to last.
          </p>
        </div>
      </div>
      <div className="space-y-8 flex-1">
        <h2 className="text-headline-lg-mobile sm:text-headline-lg text-on-background">
          What I Love
        </h2>

        <div className="flex flex-wrap gap-4">
          {userData.skills.map((skill) => (
            <Badge key={skill}>{skill}</Badge>
          ))}
        </div>

        <p className="w-full p-8 border italic border-outline-variant rounded-2xl bg-surface-container-highest text-on-surface-variant text-base leading-6">
          <q>{userData.about.moto}</q>
        </p>
      </div>
    </motion.div>
  );
}
