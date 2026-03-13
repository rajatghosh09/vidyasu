import { Outlet } from "react-router-dom"
import Navbar from "../components/comon/AuthNavabr/Navbar"
import Footer from "../components/comon/Footer/Footer"


const AuthLayout = () => {
    return (
        <>
            <Navbar />
            <Outlet />
            <Footer/>
        </>
    )
}

export default AuthLayout