import { Navigate, Outlet } from "react-router-dom";
import { useAppSeletor } from "../../Hooks/utils/redux";

const AdminProtected = () => {
    const { role } = useAppSeletor((state) => state.auth);


    //   if (!token) {
    //     return <Navigate to="/auth/login" replace />;
    //   }

    return (
        role === "admin" ? <Outlet /> : <Navigate to="/auth/login" />
    )
};

export default AdminProtected;