import * as userData from '~/content/data/user.json'
import { Timeline } from '../ui/Timeline';

export function Experiences() {
  return (
    <div id="experiences" className="max-w-6xl mx-auto min-h-screen overflow-hidden flex items-center justify-center flex-col bg-surface-container-low gap-24 px-8 pt-20 pb-10">
      <div className="space-y-5">
        <h2 className="text-headline-lg-mobile sm:text-headline-lg text-on-background text-center">
          Career Path
        </h2>
        <span className="inline-block w-full text-center text-base text-on-surface-variant">
          A journey of continuous learning and architectural evolution.
        </span>
      </div>

      <Timeline items={userData.experiences} className='max-w-3xl mx-auto' />
    </div>
  );
}
