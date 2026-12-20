/** One primary area of the application: the single source of the landing page and the navigation. */
export interface PrimaryArea {
  key: string;
  label: string;
  path: string;
  description: string;
  points: string[];
}

/** Red-phase stub: any use throws until the list is written. */
export const primaryAreas: PrimaryArea[] = new Proxy([], {
  get() {
    throw new Error("VortexNotImplemented");
  },
});
