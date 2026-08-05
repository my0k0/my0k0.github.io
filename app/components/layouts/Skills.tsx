import { motion } from "framer-motion";
import type { ReactNode } from "react";
import * as userData from "~/content/data/user.json";
import { TechStackCard } from "../ui/TechStackCard";
import {
  BackendIcon,
  FrontendIcon,
  InfrastructureIcon,
} from "../ui/TechStackIcons";

const icons: Record<keyof (typeof userData)["techStack"], ReactNode> = {
  frontend: <FrontendIcon className="text-on-primary" />,
  backend: <BackendIcon className="text-on-primary" />,
  infrastructure: <InfrastructureIcon className="text-on-primary" />,
};

export function Skills() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      id="skills"
      className="max-w-6xl mx-auto min-h-screen overflow-hidden flex items-center justify-center gap-10 px-8 pt-20 pb-4"
    >
      <div className="space-y-5">
        <h2 className="text-headline-lg-mobile sm:text-headline-lg text-on-background text-center">
          Tech Stack
        </h2>
        <span className="inline-block w-full text-center text-base text-on-surface-variant">
          A comprehensive toolkit for modern product development.
        </span>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 place-items-center">
          {Object.keys(userData.techStack).map((tech) => (
            <TechStackCard
              key={tech}
              className="mt-8"
              icon={
                <div className="w-8 h-8 flex items-center justify-center gap-1 bg-primary rounded">
                  {icons[tech as keyof (typeof userData)["techStack"]]}
                </div>
              }
              tech={tech as keyof (typeof userData)["techStack"]}
              title={tech}
            />
          ))}
        </div>
      </div>
    </motion.div>
  );
}
