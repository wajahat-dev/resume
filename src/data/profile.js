// All site content lives in profile.json so it can be edited from /admin.
// The admin page saves changes back to GitHub; Vercel then rebuilds the site.
import data from "./profile.json";

export default data;

export const {
  site,
  person,
  hero,
  sections,
  jobs,
  featuredProjects,
  moreProjects,
  skillGroups,
  degrees,
  certifications,
  awards,
  languages,
} = data;
