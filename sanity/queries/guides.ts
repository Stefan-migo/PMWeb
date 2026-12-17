import { defineQuery } from "next-sanity";
import { client } from "@/sanity/client";
import type { AftercareGuideDoc, QuoteGuideDoc } from "@/app/_lib/tattoo/guides-source";
import type { TrajectoryDoc } from "@/app/_lib/arte/trajectory-source";

/** The aftercare tabs and the things to avoid, in studio order. */
export const AFTERCARE_GUIDE_QUERY = defineQuery(`*[_type == "aftercareGuide" && isPublished == true][0]{
  stages[]{ tab, title, text },
  "avoid": avoid[]
}`);

/** The quoting steps and their frequently asked questions. */
export const QUOTE_GUIDE_QUERY = defineQuery(`*[_type == "quoteGuide" && isPublished == true][0]{
  steps[]{ title, text },
  faqs[]{ question, answer }
}`);

/** Art trajectory: current and past shows, education and awards. */
export const TRAJECTORY_QUERY = defineQuery(`*[_type == "trajectory" && isPublished == true][0]{
  currentShows[]{ title, venue, year, date },
  pastShows[]{ title, venue, year },
  education[]{ title, meta },
  awards[]{ title, meta },
  pageEyebrow, pageTitle, pageTitleEm, pageLead, currentLabel,
  showsHeading, educationHeading, awardsHeading, ctaContactLabel, ctaAboutLabel,
  showPageEyebrow, showPageTitle, showPageTitleEm, showPageLead, showCurrentLabel,
  showShowsHeading, showEducationHeading, showAwardsHeading, showCtaContactLabel, showCtaAboutLabel
}`);

export const GUIDE_REVALIDATE_SECONDS = 300;

const options = (tag: string) => ({
  next: { revalidate: GUIDE_REVALIDATE_SECONDS, tags: [tag] },
});

export async function fetchAftercareGuideDoc(): Promise<AftercareGuideDoc | null> {
  return client.fetch<AftercareGuideDoc | null>(AFTERCARE_GUIDE_QUERY, {}, options("aftercareGuide"));
}

export async function fetchQuoteGuideDoc(): Promise<QuoteGuideDoc | null> {
  return client.fetch<QuoteGuideDoc | null>(QUOTE_GUIDE_QUERY, {}, options("quoteGuide"));
}

export async function fetchTrajectoryDoc(): Promise<TrajectoryDoc | null> {
  return client.fetch<TrajectoryDoc | null>(TRAJECTORY_QUERY, {}, options("trajectory"));
}
