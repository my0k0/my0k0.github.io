import { MailIcon, MapPin } from "lucide-react";
import { InfoCard } from "../ui/InfoCard";
import { ContactCard } from "../ui/ContactCard";
import * as userData from '~/content/data/user.json'

export function Contact() {
  return (
    <div id="contact" className="max-w-6xl w-full mx-auto min-h-screen overflow-hidden flex items-center justify-center flex-wrap gap-10 px-8 pt-20 pb-4">
      <div className="space-y-8 flex-1 max-w-full text-on-background">
        <h2 className="text-headline-lg-mobile sm:text-headline-lg text-on-background">
          Let's build something remarkable.
        </h2>
        <span className="inline-block w-full text-base text-on-surface-variant">
          I'm currently available for freelance projects and consulting. If you have an idea that needs a technical partner, I'd love to hear it.
        </span>

        <InfoCard label="email me" value={userData.email} icon={<MailIcon size={16} className="text-primary" />} />
        <InfoCard label="location" value={userData.location} icon={<MapPin size={16} className="text-primary" />} />
      </div>
      <div className="space-y-8 flex-1">
        <ContactCard />
      </div>
    </div>
  );
}
