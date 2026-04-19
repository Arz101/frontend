import { suggestion } from "@/api/follows-api";
import type { UserNode } from "@/types";
import { useEffect, useState } from "react"
import { Link } from "react-router-dom";


export default function LeftSidebarOut(){
    const [error, setError] = useState("")
    const [users, setUsers] = useState<UserNode[]>();


    useEffect(() => {
        const handleGetSuggestions = async () => {
            const sug = await suggestion();
            if(sug.success){
                setUsers(sug.users);
            } else {
                setError("Error al cargar las sugerencias");
            }
        }
        handleGetSuggestions();
    }, []);

    return(
        <aside className="sticky top-6 flex flex-col gap-1 py-1">
            <p className="px-3 pb-4 text-lg font-bold tracking-tight">Suggestions</p>
            {error && <p className="text-sm text-destructive text-center">{error}</p>}
            {users?.map((user) => (
                <div
                    key={user.id}
                    className="flex items-center gap-3 px-3 py-2 hover:bg-muted/50 cursor-pointer transition-colors"
                >
                    {user.avatar ? (
                        <img
                            src={user.avatar}
                            alt={user.username}
                            className="size-8 rounded-full object-cover"
                        />
                    ) : (
                        <div className="size-8 rounded-full bg-primary/10 flex items-center justify-center text-xs font-semibold text-primary">
                            {user.username[0].toUpperCase()}
                        </div>
                    )}
                    <Link to={`/user/${user.username}`} className="text-sm font-semibold hover:underline">
                        {user.username}
                    </Link>
                </div>
            ))}
        </aside>
    )
}