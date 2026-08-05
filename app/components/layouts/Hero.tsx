import { motion } from "framer-motion";
import { AtSign, Mail, User } from "lucide-react";
import * as userData from "~/content/data/user.json";
import { Button } from "../ui/Button";

export function Hero() {
  return (
    <div
      id="hero"
      className="max-w-6xl mx-auto min-h-screen overflow-hidden flex gap-10 items-center flex-wrap bg-surface px-8 pt-32 pb-4"
    >
      <motion.div
        className="text-on-background max-w-xl space-y-5"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 12 }}
        transition={{ duration: 0.22, ease: [0.22, 0.1, 0.36, 0.1] }}
      >
        <h1 className="mb-0 text-headline-lg-mobile sm:text-headline-lg">
          {userData.description}
        </h1>
        <h2 className="text-headline-md text-primary">{userData.title}</h2>
        <span className="text-body-md text-on-background text-wrap inline-block">
          {userData.info}
        </span>

        <div className="mt-4 flex w-full justify-start items-center gap-4">
          {/*<Button>
            View Projects
          </Button>*/}
          <Button href={`files/${userData.cv.name}`} download={true}>
            Resume
          </Button>
        </div>

        <div className="mt-4 flex items-center gap-4">
          <User size={16} className="cursor-pointer" />
          <AtSign size={16} className="cursor-pointer" />
          <Mail size={16} className="cursor-pointer" />
        </div>
      </motion.div>
      <div className="flex items-center justify-center text-white/10 -order-1 lg:order-1">
        <div className="relative shrink-0 hero-image text-center md:text-left">
          <img src={`${import.meta.env.BASE_URL}files/photo_1.jpeg`} alt="Hero photo" />
        </div>
      </div>
    </div>
  );
}
