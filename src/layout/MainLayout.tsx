import { Outlet, useLocation } from "react-router-dom";
import Header from "../components/comon/Header/Header";
import Footer from "../components/comon/Footer/Footer";
import NavBar from "../components/comon/Header/NavBar";
import TopBar from "../components/comon/Header/TopBar";
import CreativeInResearch from "../components/comon/Footer/CreativeInResearch";

const MainLayout = () => {
  const loaction = useLocation();
  return (
    <>
      <TopBar />
      {!(loaction.pathname === "/") && (
        <Header />)}
      <NavBar/>
      <Outlet />
      <CreativeInResearch/>
      <Footer />
    </>
  );
};

export default MainLayout;
