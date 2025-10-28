import { recipe, echo, ecommerce, movie, expense } from "../assets";

const projects = [
  {
    title: "E-Commerce Web",
    imgSrc: ecommerce,
    about: "A modern online shopping platform built with responsive design, product listings, and a functional cart system.",
    githubLink: "https://github.com/Musaib4/e-commerce-website",
    demoLink: "https://musaibly.netlify.app/",
  },
  {
    title: "Movie Search",
    imgSrc: movie,
    about: "An interactive app that lets users search for movies, view details, and explore trending films using an API.",
    githubLink:
      "https://github.com/Musaib4/web-projects-collection/tree/main/Level%203/Movie%20Search%20App",
    demoLink: "",
  },
  {
    title: "Recipe Finder",
    imgSrc: recipe,
    about: "A simple recipe search app that helps users discover dishes and cooking instructions based on ingredients.",
    githubLink:
      "https://github.com/Musaib4/web-projects-collection/tree/main/Level%203/recipe%20finder%20App",
    demoLink: "",
  },
  {
    title: "Expense Tracker",
    imgSrc: expense,
    about: "A personal finance tool that tracks income and expenses, providing insights into your spending habits.",
    githubLink:
      "https://github.com/Musaib4/web-projects-collection/tree/main/Level%203/Expense%20Tracker%20App",
    demoLink:"",
  },
  {
    title: "Echo Mind",
    imgSrc: echo,
    about: "A Simple ai which gives solution of your queries",
    githubLink: "https://github.com/Musaib4/echoMind",
    demoLink:"",
  },
];

export default projects;
