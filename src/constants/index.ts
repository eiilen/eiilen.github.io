import { lantern, takoyaki, tree, wagasa } from "../assets/icons";

const menus = [
  {
    id: "aboutme",
    name: "about me",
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

export {
  menus,
};

const ABOUT_LOCATION = {
  id: 1,
  type: "aboutme",
  name: "about me",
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
  aboutme: ABOUT_LOCATION,
  link: LINK_LOCATION,
  work: WORK_LOCATION,
  contact: CONTACT_LOCATION,
};

const INITIAL_Z_INDEX = 1000;

const WINDOW_CONFIG = {
  aboutme: { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null },
  link: { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null },
  work: { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null },
  contact: { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null },
} as const;

export { INITIAL_Z_INDEX, WINDOW_CONFIG };