import { lantern, takoyaki, tree, wagasa } from "../assets/icons";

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
  tools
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

export { INITIAL_Z_INDEX, WINDOW_CONFIG };