import { lantern, takoyaki, tree, wagasa } from "../assets/icons";
import { d_portfolio, mac_portfolio } from "../assets/images";

const menus = [
  {
    id: "about",
    name: "about",
    icon: lantern,
  },
  {
    id: "link",
    name: "links",
    icon: takoyaki,
  },
  {
    id: "work",
    name: "work",
    icon: wagasa,
  },
  {
    id: "contact",
    name: "contact",
    icon: tree,
  },
];
const social = [
  {
    id: 1,
    name: "github",
    icon: "fa-brands fa-github",
    link: "https://github.com/eiilen",
  },
  {
    id: 2,
    name: "telegram",
    icon: "fa-brands fa-telegram",
    link: "https://t.me/ilenvin",
  },
  {
    id: 3,
    name: "linkedin",
    icon: "fa-brands fa-square-linkedin",
    link: "https://linkedin.com/in/ilenvin",
  },
  {
    id: 4,
    name: "instagram",
    icon: "fa-brands fa-instagram",
    link: "https://instagram.com/ilenvin",
  },
];

const links = [
  {
    id: 1,
    name: "github",
    icon: "fa-brands fa-github",
    link: "https://github.com/eiilen",
  },
  {
    id: 2,
    name: "telegram",
    icon: "fa-brands fa-telegram",
    link: "https://t.me/ilenvin",
  },
  {
    id: 3,
    name: "linkedin",
    icon: "fa-brands fa-square-linkedin",
    link: "https://linkedin.com/in/ilenvin",
  },
  {
    id: 4,
    name: "instagram",
    icon: "fa-brands fa-instagram",
    link: "https://instagram.com/ilenvin",
  },
  // {
  //   id: 5,
  //   name: "x",
  //   icon: "fa-brands fa-x-twitter",
  //   link: "https://x.com/ilenvin",
  // },
  // {
  //   id: 6,
  //   name: "discord",
  //   icon: "fa-brands fa-discord",
  //   link: "https://discord.com/users/eivocado",
  // },
];

const project = [
  {
    id: 1,
    name: "3D Portfolio",
    description: "3D interactive portfolio website, using react three fiber and gsap, good one to play around :)",
    cover: d_portfolio,
    link: "https://ei-vin.vercel.app",
  },
  {
    id: 2,
    name: "Mac Portfolio",
    description: "Portfolio macOS like website, with pop-up window. i love how dynamic this one is :)",
    cover: mac_portfolio,
    link: "https://eiilen.github.io/mac-portfolio",
  },
];

const skills = [
  {
    id: 1,
    name: "Angular",
  },
  {
    id: 2,
    name: "TypeScript",
  },
  {
    id: 3,
    name: "JavaScript",
  },
  {
    id: 4,
    name: "React",
  },
  {
    id: 5,
    name: "HTML/CSS",
  },
];

const tools = [
  {
    id: 1,
    name: "VsCode",
  },
  {
    id: 2,
    name: "Webstorm",
  },
  {
    id: 3,
    name: "Github",
  },
  {
    id: 4,
    name: "Gitlab",
  },
  {
    id: 5,
    name: "Figma",
  },
  {
    id: 6,
    name: "Postman",
  },
];

export {
  menus,
  social,
  skills,
  tools,
  project,
  links,
};

const ABOUT_LOCATION = {
  id: 1,
  type: "about",
  name: "about",
};
const LINK_LOCATION = {
  id: 2,
  type: "link",
  name: "links",
};
const WORK_LOCATION = {
  id: 3,
  type: "work",
  name: "work",
};
const CONTACT_LOCATION = {
  id: 4,
  type: "contact",
  name: "contact",
};

export const locations = {
  about: ABOUT_LOCATION,
  link: LINK_LOCATION,
  work: WORK_LOCATION,
  contact: CONTACT_LOCATION,
};

const INITIAL_Z_INDEX = 1000;

const WINDOW_CONFIG = {
  about: { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null },
  link: { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null },
  work: { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null },
  contact: { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null },
} as const;

type WindowKey = keyof typeof WINDOW_CONFIG;

export { INITIAL_Z_INDEX, WINDOW_CONFIG };
export type { WindowKey };