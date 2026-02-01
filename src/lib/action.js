"use server";

import { QUERIES } from "./hygraph";

export async function getAboutPage() {
  const res = await QUERIES.aboutPage.$send();

  return res.page;
}
