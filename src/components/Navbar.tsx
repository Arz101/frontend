import { searchUser } from "@/api/api";
import type { UserFound } from "@/types";
import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";

export default function Navbar() {
    const [query, setQuery] = useState("");
    const [results, setResults] = useState<UserFound[]>([]);
    const [open, setOpen] = useState(false);
    const containerRef = useRef<HTMLDivElement>(null);

    // Debounce: espera 300ms después del último keystroke antes de buscar
    useEffect(() => {
        if (query.trim() === "") {
            setResults([]);
            setOpen(false);
            return;
        }

        const timeout = setTimeout(async () => {
            const response = await searchUser(query);
            if (response.success) {
                setResults(response.users);
                setOpen(response.users.length > 0);
            }
        }, 300);

        return () => clearTimeout(timeout);
    }, [query]);

    // Cierra el dropdown al hacer click fuera
    useEffect(() => {
        const handleClickOutside = (e: MouseEvent) => {
            if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
                setOpen(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    return (
        <header className="fixed top-0 left-0 right-0 z-50 h-14 border-b border-border bg-background flex items-center px-6 gap-6">
            <span className="font-bold text-primary text-lg shrink-0">SocialApp</span>

            <div ref={containerRef} className="relative w-full max-w-sm">
                <div className="flex items-center border border-border rounded-none px-3 py-1.5 bg-muted/40 focus-within:ring-1 focus-within:ring-primary">
                    <input
                        type="text"
                        placeholder="Buscar usuarios..."
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        className="w-full bg-transparent text-sm outline-none placeholder:text-muted-foreground"
                    />
                </div>

                {open && (
                    <div className="absolute top-full mt-1 left-0 right-0 border border-border bg-background shadow-md z-50">
                        {results.map((user) => (
                            <div
                                key={user.id}
                                className="flex items-center gap-3 px-3 py-2 hover:bg-muted/50 cursor-pointer transition-colors"
                            >
                                {user.avatarUrl ? (
                                    <img
                                        src={user.avatarUrl}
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
                    </div>
                )}
            </div>
        </header>
    );
}
