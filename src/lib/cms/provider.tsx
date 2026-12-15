"use client";

import { createContext, useContext, type ReactNode } from "react";
import type { ActivitySection } from "@/lib/activity-sections";
import type { PublishedNavigationPage } from "./content";
import type { Contact, Identity, ModuleState } from "./site";

export type Site = {
  identity?: Identity;
  contact?: Contact;
  modules?: ModuleState;
  governance?: { slug: string; title: string }[];
  activitySections?: ActivitySection[];
  navigation?: PublishedNavigationPage[];
  editorialVisible?: boolean;
  mediaVisible?: boolean;
  libraryVisible?: boolean;
  filesVisible?: boolean;
};

const CmsContext = createContext<Site>({});

export function CmsProvider({ children, initial }: { children: ReactNode; initial: Site }) {
  return <CmsContext.Provider value={initial}>{children}</CmsContext.Provider>;
}

export function useCmsSite() {
  return useContext(CmsContext);
}
