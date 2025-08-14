import React from "react";
import { Navbar } from "./component/Navbar";
import { Home } from "./component/Home";
import { Footer } from "./component/Footer";
export const App = () => {
  return (
    <>
      <Navbar/>
      <Home/>
      <Footer/>
    </>
  )
}