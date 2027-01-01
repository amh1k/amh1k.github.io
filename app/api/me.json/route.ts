import { education, profile, skillGroups, work } from "@/lib/portfolio-data";

export const dynamic = "force-static";

export function GET() {
  return Response.json({
    name: profile.name,
    headline: profile.headline,
    location: profile.location,
    email: profile.email,
    links: {
      github: profile.github,
      linkedin: profile.linkedin,
      codeforces: profile.codeforces,
      leetcode: profile.leetcode,
      resume: `https://abdulmoizhussain.com${profile.resume}`,
    },
    work: work.map(({ organization, title, period }) => ({ organization, title, period })),
    education,
    skills: Object.fromEntries(skillGroups.map((group) => [group.title, group.items.split(", ")])),
  });
}
