import { cn } from "@/lib/utils";

type IconName =
  | "arrow"
  | "briefcase"
  | "chart"
  | "document"
  | "layers"
  | "message"
  | "search"
  | "spark"
  | "menu"
  | "close"
  | "moon"
  | "sun"
  | "mail"
  | "link";

const paths: Record<IconName, string> = {
  arrow: "M5 12h14M13 5l7 7-7 7",
  briefcase: "M10 6V5a2 2 0 0 1 2-2h0a2 2 0 0 1 2 2v1M4 7h16v12H4zM4 12h16",
  chart: "M5 19V9M12 19V5M19 19v-7",
  document: "M7 3h7l4 4v14H7zM14 3v5h5M10 13h6M10 17h6",
  layers: "M12 3 3 8l9 5 9-5-9-5zM3 13l9 5 9-5M3 18l9 5 9-5",
  message: "M4 5h16v11H8l-4 4z",
  search: "M11 19a8 8 0 1 1 5.7-2.3L21 21",
  spark: "M12 2l1.7 6.3L20 10l-6.3 1.7L12 18l-1.7-6.3L4 10l6.3-1.7z",
  menu: "M4 7h16M4 12h16M4 17h16",
  close: "M6 6l12 12M18 6 6 18",
  moon: "M20 15.5A8.5 8.5 0 0 1 8.5 4 7 7 0 1 0 20 15.5z",
  sun: "M12 4V2M12 22v-2M4.9 4.9 3.5 3.5M20.5 20.5l-1.4-1.4M4 12H2M22 12h-2M4.9 19.1l-1.4 1.4M20.5 3.5l-1.4 1.4M12 17a5 5 0 1 0 0-10 5 5 0 0 0 0 10z",
  mail: "M4 6h16v12H4zM4 7l8 6 8-6",
  link: "M10 13a5 5 0 0 0 7.1 0l2-2a5 5 0 0 0-7.1-7.1l-1.1 1.1M14 11a5 5 0 0 0-7.1 0l-2 2a5 5 0 1 0 7.1 7.1l1.1-1.1",
};

export function Icon({ name, className }: { name: IconName; className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={cn("h-5 w-5", className)}
    >
      <path d={paths[name]} />
    </svg>
  );
}
