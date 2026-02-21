import React from "react";
import Header from "./Header";
import Footer from "./Footer";
import { Outlet } from "react-router-dom";

const Layout = () => {
  return (
    <>
      <Header></Header>

      <main style={{ minHeight: "80vh" }}>
        <Outlet></Outlet>
      </main>

      <Footer></Footer>
    </>
  );
};

export default Layout;
