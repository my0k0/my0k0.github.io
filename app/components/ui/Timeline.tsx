import { cn } from "~/lib/utils";
import { TimelineItem, type TimelineItemProps } from "./TimelineCard";

interface TimelineProps {
  items: TimelineItemProps[];
}

export function Timeline({
  items,
  className,
  ...props
}: TimelineProps & React.ComponentProps<"ul">) {
  return (
    <ul className={cn("relative flex flex-col", className)} {...props}>
      {items.map((item, index) => (
        <li
          className="relative shrink-0 items-center grid grid-rows-[minmax(0,1fr)_auto_minmax(0,1fr)] grid-cols-[auto_minmax(0,1fr)_minmax(0,1fr)] sm:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] sm:grid-rows-[minmax(0,1fr)_auto_minmax(0,1fr)]"
          key={item.company}
        >
          <hr
            className={cn(
              "border-none h-full w-1 row-start-1 col-start-1 sm:row-start-1 sm:col-start-2 bg-outline-variant justify-self-center",
              {
                invisible: index === 0,
              },
            )}
          />
          <div className="row-start-2 col-start-1 sm:row-start-2 sm:col-start-2">
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <rect
                x="2"
                y="2"
                width="20"
                height="20"
                rx="10"
                fill="#4648D4"
                stroke="#FAF8FF"
                strokeWidth="4"
              />
            </svg>
          </div>
          <TimelineItem
            {...item}
            className={cn(
              "row-start-1 row-end-4 col-start-2 col-end-4 self-center justify-self-start ml-4 ",
              {
                "sm:col-start-1 sm:col-end-2 sm:row-start-1 sm:row-end-4  sm:justify-self-end":
                  index % 2 === 0,
                "sm:col-start-3 sm:col-end-4 sm:row-start-1 sm:row-end-4 sm:justify-self-start":
                  index % 2 === 1,
                "sm:ml-4": index % 2 !== 0,
                "sm:mr-4": index % 2 === 0,
              },
            )}
          />
          <hr
            className={cn(
              "border-none h-full w-1 row-start-3 col-start-1 sm:row-start-3 sm:col-start-2 bg-outline-variant justify-self-center",
              {
                invisible: index === items.length - 1,
              },
            )}
          />
        </li>
      ))}
    </ul>
  );
}
