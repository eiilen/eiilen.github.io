import { lantern, takoyaki, tree, wagasa } from "../assets/icons";

const menus = [
  {
    id: "aboutme",
    name: "about me",
    icon: lantern,
    canOpen: true,
  },
  {
    id: "link",
    name: "links",
    icon: takoyaki,
    canOpen: true,
  },
  {
    id: "work",
    name: "work",
    icon: wagasa,
    canOpen: true,
  },
  {
    id: "contact",
    name: "contact",
    icon: tree,
    canOpen: true,
  },
];

export {
  menus,
};