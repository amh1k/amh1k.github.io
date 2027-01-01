export const navItems = [
  { label: "home", href: "/" },
  { label: "about", href: "/about/" },
  { label: "work", href: "/work/" },
  { label: "projects", href: "/projects/" },
  { label: "writing", href: "/writing/" },
  { label: "contact", href: "/contact/" },
];

/** Every page, for the sitemap, the terminal and the 404 page's suggestions. */
export const routes = [
  ...navItems,
  { label: "colophon", href: "/colophon/" },
  { label: "teapot", href: "/teapot/" },
];

/** Shown when you run `eggs` in the terminal. Hints stay vague on purpose. */
export const eggs = [
  { id: "terminal", hint: "backtick opens a door" },
  { id: "help", hint: "ask the keyboard a question" },
  { id: "console", hint: "developers keep their own console" },
  { id: "source", hint: "the source has a secret word" },
  { id: "sudo", hint: "ask for more than you are allowed" },
  { id: "curl", hint: "this site has an API" },
  { id: "konami", hint: "a very old cheat code" },
  { id: "ratelimit", hint: "click the logo like you mean it" },
  { id: "goroutines", hint: "type the name of a language" },
  { id: "npm", hint: "type the name of a package manager" },
  { id: "teapot", hint: "ask for coffee" },
  { id: "notfound", hint: "go somewhere that does not exist" },
  { id: "idle", hint: "leave, then come back" },
  { id: "print", hint: "some people still use paper" },
] as const;

export type EggId = (typeof eggs)[number]["id"];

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
