import { Navigate } from "react-router-dom";

export default function ProtectedRoute({ children } : { children: React.ReactNode}) {
    const token = localStorage.getItem("access-token");

    if(token){
        return children;
    } 
    return <Navigate to={"/login"} />
}