/** One primary area of the application: the single source of the landing page and the navigation. */
export interface PrimaryArea {
  key: string;
  label: string;
  path: string;
  description: string;
  points: string[];
}

/** Every primary area. A capability that adds one adds an entry here and nowhere else. */
export const primaryAreas: PrimaryArea[] = [
  {
    key: "record-time-entry",
    label: "Record a time entry",
    path: "/record-time-entry",
    description: "Log the hours you worked on a date, with a short note.",
    points: ["Date, hours and a note, then Save", "Hours above 0 and up to 24; no future dates"],
  },
  {
    key: "review-entries",
    label: "Review entries",
    path: "/review-entries",
    description: "See your entries newest first and your total hours per day.",
    points: [
      "Sortable table of your entries",
      "Chart of hours per day, with public holidays marked",
    ],
  },
];
