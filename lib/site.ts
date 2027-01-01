export const navItems = [
  { label: "home", href: "/" },
  { label: "about", href: "/about/" },
  { label: "work", href: "/work/" },
  { label: "projects", href: "/projects/" },
  { label: "open source", href: "/open-source/" },
  { label: "writing", href: "/writing/" },
  { label: "contact", href: "/contact/" },
];

/** Every page, for the sitemap, the terminal and the 404 page's suggestions. */
export const routes = [
  ...navItems,
  { label: "colophon", href: "/colophon/" },
];

export const proverbs = [
  { text: "Don’t communicate by sharing memory; share memory by communicating.", by: "Rob Pike" },
  { text: "Concurrency is not parallelism.", by: "Rob Pike" },
  { text: "Clear is better than clever.", by: "Rob Pike" },
  { text: "Errors are values.", by: "Rob Pike" },
  { text: "A little copying is better than a little dependency.", by: "Rob Pike" },
  { text: "Make the zero value useful.", by: "Rob Pike" },
  { text: "The bigger the interface, the weaker the abstraction.", by: "Rob Pike" },
  { text: "Make it work, make it right, make it fast.", by: "Kent Beck" },
  {
    text: "There are only two hard things in computer science: cache invalidation and naming things.",
    by: "Phil Karlton",
  },
];
