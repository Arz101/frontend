import { useNavigate, useLocation } from "react-router-dom";
import { House, User, SignOut, Timer, Heart } from "@phosphor-icons/react";
import LeftSidebarOut from "./LeftSidebarOut";

const navItems = [
    { label: "Inicio", icon: House, path: "/" },
    { label: "Perfil", icon: User, path: "/profile" },
    { label: "Timeline", icon: Timer, path: "/timeline"},
    { label: "Liked", icon: Heart, path: "/likes"}
];

export default function LeftSidebar() {
    const navigate = useNavigate();
    const location = useLocation();

    const handleLogout = () => {
        localStorage.removeItem("access-token")
        localStorage.removeItem("refresh-token")
        navigate("/login")
    };

    return (
        <aside className="sticky top-6 flex flex-col gap-1">

            <p className="px-3 pb-4 text-lg font-bold tracking-tight">App</p>

            {navItems.map(({ label, icon: Icon, path }) => (
                <button
                    key={path}
                    onClick={() => navigate(path)}
                    data-active={location.pathname === path}
                    className="flex items-center gap-3 rounded-none px-3 py-2 text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground data-[active=true]:bg-muted data-[active=true]:text-foreground data-[active=true]:font-medium"
                >
                    <Icon size={18} />
                    {label}
                </button>
            ))}

            <button
                onClick={handleLogout}
                className="mt-4 flex items-center gap-3 rounded-none px-3 py-2 text-sm text-muted-foreground transition-colors hover:bg-destructive/10 hover:text-destructive"
            >
                <SignOut size={18} />
                Cerrar sesión
            </button>
            <LeftSidebarOut/>
        </aside>
    );
}
