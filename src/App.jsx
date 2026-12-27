import React from "react";
import Entrance from "./components/Entrance.jsx";
import Header from "./components/Header.jsx";
import Menu from "./components/Menu.jsx";
import Footer from "./components/Footer.jsx";
import { routes } from "./routes.js";

export default function App({ path, Page }) {
  const { label } = routes[path];
  return (
    <>
      <Entrance home={path === "/"} label={label} />
      <Header />
      <Menu />
      <Page />
      <Footer />
    </>
  );
}
