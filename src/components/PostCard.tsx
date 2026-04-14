import { getComments } from "@/api/api";
import { type CommentsResponse, type PostResponse } from "@/types";
import { Heart, ChatCircle } from "@phosphor-icons/react";
import { useEffect, useState } from "react";
import { Link } from "react-router";
import CommentCard from "./CommentCard";

export default function PostCard({ item }: { item: PostResponse }) {
    const { post, hashtags } = item;
    const [pressed, setPressed] = useState<number | null>(null);
    const [comments, setComments] = useState<CommentsResponse[]>();
    const [error, setError] = useState("");

    const formattedDate = new Date(post.datecreated).toLocaleDateString("es-ES", {
        day: "numeric",
        month: "short",
        year: "numeric",
    });

    const handleComments = async (postId: number) => {
        setError("")
        setPressed(pressed === postId ? null : postId);
        const response = await getComments(postId)
        if(response.success){
            setComments(response.comments)
        } else {
            setError("Error cargando los comentarios");
        }
    }

    return (
        // Tarjeta: fondo blanco, borde, separación entre tarjetas
        <div className="border border-border bg-background rounded-none p-4 space-y-3">

            {/* Cabecera: avatar + usuario + fecha */}
            <div className="flex items-center gap-3">
                {/* Avatar: círculo con la inicial del usuario */}
                <div className="size-9 rounded-full bg-primary/10 flex items-center justify-center text-sm font-semibold text-primary">
                    {post.username[0].toUpperCase()}
                </div>
                <div>
                    <Link to={`/user/${post.username}`} className="text-sm font-semibold hover:underline">
                        {post.username}
                    </Link>
                    <p className="text-xs text-muted-foreground">{formattedDate}</p>
                </div>
            </div>

            {/* Descripción */}
            <p className="text-sm">{post.description}</p>

            {/* Imagen (solo si viene) */}
            {post.picture && (
                <img
                    src={post.picture}
                    alt="post"
                    className="w-full rounded-none object-cover max-h-96"
                />
            )}

            {/* Hashtags */}
            {hashtags.length > 0 && (
                <div className="flex flex-wrap gap-1">
                    {hashtags.map((tag) => (
                        <span key={tag} className="text-xs text-primary">
                            #{tag}
                        </span>
                    ))}
                </div>
            )}

            {/* Footer: likes y comentarios */}
            <div className="flex gap-4 pt-1">
                <button className="flex items-center gap-1 text-xs text-muted-foreground hover:text-primary transition-colors">
                    <Heart size={15} />
                    {post.likes}
                </button>
                <button className="flex items-center gap-1 text-xs text-muted-foreground hover:text-primary transition-colors"
                    onClick={() => handleComments(post.id)}
                >
                    <ChatCircle size={15} />
                    {post.comments}
                </button>
            </div>

            {pressed && (
                <main className="space-y-4">
                    {error && <p className="text-sm text-destructive text-center">{error}</p>}
                    {comments?.map((item) => (
                        <CommentCard key={item.id} comment={item} />
                    ))}
                </main>
            )}
        </div>
    );
}
