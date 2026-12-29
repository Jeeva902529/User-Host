import noodlesImg from "../assets/noodles-menu.jpg";
import dosaImg from "../assets/dosa-menu.jpg";
import momosImg from "../assets/momos-menu.jpg";
import friedriceImg from "../assets/friedricemenu.jpg";
import biryaniImg from "../assets/biryani-menu.jpg";
import pastaImg from "../assets/pastamenu.jpg";
import burgerImg from "../assets/burger.jpg";
import idliImg from "../assets/idlimenu.jpg";
import naanImg from "../assets/naanmenu.jpg";
import rollImg from "../assets/rollmenu.jpg";
import pizzaImg from "../assets/pizza.jpg";
import sandwichImg from "../assets/sandwichmenu.jpg";
import cakeImg from "../assets/cakemenu.jpg";
import icecreamImg from "../assets/icecream.jpg";
import cookiesImg from "../assets/cookies.jpg";
import pieImg from "../assets/piemenu.jpg";
import browniesImg from "../assets/browniesmenu.jpg";
import doughnutsImg from "../assets/donutsmenu.jpg";
import friedDessertsImg from "../assets/FriedDessertsmenu.jpg";
import puddingImg from "../assets/puddingmenu.jpg";
import pastriesImg from "../assets/Pastriesmenu.jpg";
import gulabJamunImg from "../assets/gulabjamun.jpg";
import jalebiImg from "../assets/jalebimenu.jpg";
import halwaImg from "../assets/halwa.jpg";

export const API_BASE_URL =
  import.meta.env.VITE_API_URL || "https://back-end-res-6emf.onrender.com";

const SAVORY_ADDONS = [
  { name: "Extra Cheese", price: 25 },
  { name: "Spicy Dip", price: 15 },
  { name: "Garlic Butter", price: 20 },
  { name: "Extra Veggies", price: 30 },
];

const INDIAN_ADDONS = [
  { name: "Extra Raita", price: 20 },
  { name: "Butter / Ghee", price: 25 },
  { name: "Extra Gravy", price: 30 },
  { name: "Roasted Papad", price: 15 },
];

const DESSERT_ADDONS = [
  { name: "Vanilla Scoop", price: 35 },
  { name: "Hot Chocolate Fudge", price: 25 },
  { name: "Roasted Nuts", price: 20 },
  { name: "Whipped Cream", price: 20 },
];

export const CATEGORIES = [
  // Main Course (12)
  {
    slug: "noodles",
    apiCategory: "noodles",
    name: "Noodles",
    title: "NOODLES",
    subtitle: "Wok-tossed noodles with bold Asian spices",
    badge: "Wok Fresh",
    section: "main",
    path: "/Home/Noodles",
    backPath: "/Home",
    image: noodlesImg,
    addOns: SAVORY_ADDONS,
  },
  {
    slug: "momos",
    apiCategory: "momos",
    name: "Momos",
    title: "MOMOS",
    subtitle: "Steamed & crispy dumplings with fiery chutney",
    badge: "Hand-Folded",
    section: "main",
    path: "/Home/Momos",
    backPath: "/Home",
    image: momosImg,
    addOns: SAVORY_ADDONS,
  },
  {
    slug: "biryani",
    apiCategory: "biryani",
    name: "Biryani",
    title: "BIRYANI",
    subtitle: "Fragrant basmati rice slow-cooked with aromatic spices",
    badge: "Chef's Special",
    section: "main",
    path: "/Home/Biriyani",
    backPath: "/Home",
    image: biryaniImg,
    addOns: INDIAN_ADDONS,
  },
  {
    slug: "fried-rice",
    apiCategory: "fried-rice",
    name: "Fried Rice",
    title: "FRIED RICE",
    subtitle: "Smoky wok-fried rice loaded with fresh ingredients",
    badge: "Wok Tossed",
    section: "main",
    path: "/Home/Friedrice",
    backPath: "/Home",
    image: friedriceImg,
    addOns: SAVORY_ADDONS,
  },
  {
    slug: "dosa",
    apiCategory: "dosa",
    name: "Dosa",
    title: "DOSA",
    subtitle: "Golden crispy crepes served with sambar & chutneys",
    badge: "South Indian",
    section: "main",
    path: "/Home/Dosa",
    backPath: "/Home",
    image: dosaImg,
    addOns: INDIAN_ADDONS,
  },
  {
    slug: "pasta",
    apiCategory: "pasta",
    name: "Pasta",
    title: "PASTA",
    subtitle: "Rich, creamy & herb-infused Italian classics",
    badge: "Al Dente",
    section: "main",
    path: "/Home/Pasta",
    backPath: "/Home",
    image: pastaImg,
    addOns: SAVORY_ADDONS,
  },
  {
    slug: "burger",
    apiCategory: "burger",
    name: "Burger",
    title: "BURGERS",
    subtitle: "Juicy stacked patties in toasted brioche buns",
    badge: "Flame Grilled",
    section: "main",
    path: "/Home/Burger",
    backPath: "/Home",
    image: burgerImg,
    addOns: [
      { name: "Extra Cheese Slice", price: 25 },
      { name: "Crispy Fries Side", price: 45 },
      { name: "Jalapeño & Mayo", price: 20 },
      { name: "Double Patty", price: 60 },
    ],
  },
  {
    slug: "idli",
    apiCategory: "idli",
    name: "Idli",
    title: "IDLI",
    subtitle: "Soft steamed rice cakes with piping hot sambar",
    badge: "Steamed Fresh",
    section: "main",
    path: "/Home/Idli",
    backPath: "/Home",
    image: idliImg,
    addOns: INDIAN_ADDONS,
  },
  {
    slug: "naan",
    apiCategory: "naan",
    name: "Naan",
    title: "NAAN",
    subtitle: "Tandoor-baked flatbreads brushed with butter & garlic",
    badge: "Tandoori",
    section: "main",
    path: "/Home/Naan",
    backPath: "/Home",
    image: naanImg,
    addOns: INDIAN_ADDONS,
  },
  {
    slug: "roll",
    apiCategory: "roll",
    name: "Roll",
    title: "ROLLS",
    subtitle: "Flaky parathas wrapped around spiced fillings",
    badge: "Street Favorite",
    section: "main",
    path: "/Home/Roll",
    backPath: "/Home",
    image: rollImg,
    addOns: SAVORY_ADDONS,
  },
  {
    slug: "pizza",
    apiCategory: "pizza",
    name: "Pizza",
    title: "PIZZAS",
    subtitle: "Wood-fired artisanal pizzas with global flavors",
    badge: "Wood-Fired",
    section: "main",
    path: "/Home/Pizza",
    backPath: "/Home",
    image: pizzaImg,
    addOns: [
      { name: "Extra Cheese", price: 25 },
      { name: "Pepperoni Slices", price: 40 },
      { name: "Vegetable Topping", price: 30 },
      { name: "Barbecue Sauce", price: 15 },
      { name: "Stuffed Crust", price: 35 },
    ],
  },
  {
    slug: "sandwich",
    apiCategory: "sandwich",
    name: "Sandwich",
    title: "SANDWICHES",
    subtitle: "Toasted gourmet sandwiches layered to perfection",
    badge: "Freshly Grilled",
    section: "main",
    path: "/Home/Sandwich",
    backPath: "/Home",
    image: sandwichImg,
    addOns: SAVORY_ADDONS,
  },

  // Desserts (12)
  {
    slug: "cake",
    apiCategory: "cake",
    name: "Cake",
    title: "CAKES",
    subtitle: "Rich, moist slices crafted for every celebration",
    badge: "Bakery Fresh",
    section: "dessert",
    path: "/Desserts/Cake",
    backPath: "/Desserts",
    image: cakeImg,
    addOns: DESSERT_ADDONS,
  },
  {
    slug: "icecream",
    apiCategory: "icecream",
    name: "Ice Cream",
    title: "ICE CREAM",
    subtitle: "Creamy artisanal scoops in classic & bold flavors",
    badge: "Chilled Treat",
    section: "dessert",
    path: "/Desserts/Icecream",
    backPath: "/Desserts",
    image: icecreamImg,
    addOns: DESSERT_ADDONS,
  },
  {
    slug: "cookies",
    apiCategory: "cookies",
    name: "Cookies",
    title: "COOKIES",
    subtitle: "Warm, gooey center cookies baked fresh daily",
    badge: "Oven Warm",
    section: "dessert",
    path: "/Desserts/Cookies",
    backPath: "/Desserts",
    image: cookiesImg,
    addOns: DESSERT_ADDONS,
  },
  {
    slug: "pie",
    apiCategory: "pie",
    name: "Pie",
    title: "PIES",
    subtitle: "Golden flaky crusts filled with fruit & custard",
    badge: "Homestyle",
    section: "dessert",
    path: "/Desserts/Pie",
    backPath: "/Desserts",
    image: pieImg,
    addOns: DESSERT_ADDONS,
  },
  {
    slug: "brownies",
    apiCategory: "brownies",
    name: "Brownies",
    title: "BROWNIES",
    subtitle: "Fudgy dark chocolate squares with crisp edges",
    badge: "Belgian Cocoa",
    section: "dessert",
    path: "/Desserts/Brownie",
    backPath: "/Desserts",
    image: browniesImg,
    addOns: DESSERT_ADDONS,
  },
  {
    slug: "doughnuts",
    apiCategory: "doughnuts",
    name: "Doughnuts",
    title: "DOUGHNUTS",
    subtitle: "Pillow-soft glazed & filled doughnuts",
    badge: "Glazed Fresh",
    section: "dessert",
    path: "/Desserts/Doughnuts",
    backPath: "/Desserts",
    image: doughnutsImg,
    addOns: DESSERT_ADDONS,
  },
  {
    slug: "frieddesserts",
    apiCategory: "frieddesserts",
    name: "Fried Desserts",
    title: "FRIED DESSERTS",
    subtitle: "Crispy golden churros & indulgent sweet bites",
    badge: "Crispy Sweet",
    section: "dessert",
    path: "/Desserts/FriedDesserts",
    backPath: "/Desserts",
    image: friedDessertsImg,
    addOns: DESSERT_ADDONS,
  },
  {
    slug: "pudding",
    apiCategory: "pudding",
    name: "Pudding",
    title: "PUDDINGS",
    subtitle: "Silky, velvety puddings topped with caramel & cream",
    badge: "Silky Smooth",
    section: "dessert",
    path: "/Desserts/Pudding",
    backPath: "/Desserts",
    image: puddingImg,
    addOns: DESSERT_ADDONS,
  },
  {
    slug: "pastries",
    apiCategory: "pastries",
    name: "Pastries",
    title: "PASTRIES",
    subtitle: "Delicate layered pastries with whipped cream & fruit",
    badge: "Patisserie",
    section: "dessert",
    path: "/Desserts/Pastries",
    backPath: "/Desserts",
    image: pastriesImg,
    addOns: DESSERT_ADDONS,
  },
  {
    slug: "gulabjamun",
    apiCategory: "gulabjamun",
    name: "Gulab Jamun",
    title: "GULAB JAMUN",
    subtitle: "Warm melt-in-mouth dumplings in cardamom rose syrup",
    badge: "Indian Classic",
    section: "dessert",
    path: "/Desserts/GulabJamun",
    backPath: "/Desserts",
    image: gulabJamunImg,
    addOns: DESSERT_ADDONS,
  },
  {
    slug: "jalebi",
    apiCategory: "jalebi",
    name: "Jalebi",
    title: "JALEBI",
    subtitle: "Crispy saffron-infused spirals soaked in warm syrup",
    badge: "Served Warm",
    section: "dessert",
    path: "/Desserts/Jalebi",
    backPath: "/Desserts",
    image: jalebiImg,
    addOns: DESSERT_ADDONS,
  },
  {
    slug: "halwa",
    apiCategory: "halwa",
    name: "Halwa",
    title: "HALWA",
    subtitle: "Slow-simmered ghee halwa garnished with nuts",
    badge: "Rich & Warm",
    section: "dessert",
    path: "/Desserts/Halwa",
    backPath: "/Desserts",
    image: halwaImg,
    addOns: DESSERT_ADDONS,
  },
];

export const MAIN_CATEGORIES = CATEGORIES.filter((c) => c.section === "main");
export const DESSERT_CATEGORIES = CATEGORIES.filter((c) => c.section === "dessert");

export function findCategory(slugOrApi) {
  const key = (slugOrApi || "").toLowerCase();
  return CATEGORIES.find(
    (c) => c.slug === key || c.apiCategory === key || c.name.toLowerCase() === key
  );
}
