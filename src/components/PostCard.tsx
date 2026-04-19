import { getComments, isLiked, likesCount, setLike, unliked } from "@/api/api";
import { type CommentsResponse, type PostResponse } from "@/types";
import { Heart, ChatCircle } from "@phosphor-icons/react";
import { useEffect, useState } from "react";
import { Link } from "react-router";
import CommentCard from "./CommentCard";
import CreatePostBox from "./CreatePostBox";

export default function PostCard({ item }: { item: PostResponse }) {
    const { post, hashtags } = item;
    const [pressed, setPressed] = useState<number | null>(null);
    const [comments, setComments] = useState<CommentsResponse[]>();
    const [error, setError] = useState("");
    const [likeLoading, setLikeLoading] = useState(false);
    const [liked , setLiked] = useState<boolean>(false);
    const [count , setCount] = useState(0);
    const [countError, setCountError] = useState("");

    const formattedDate = new Date(post.datecreated).toLocaleDateString("es-ES", {
        day: "numeric",
        month: "short",
        year: "numeric",
    });

    useEffect(() => {
        const handleIsLiked = async () => {
            const response = await isLiked(post.id)
            if(response.success){
                setLiked(response.check);
            } else {
                setError("Error cargando likes")
            }
        }
        handleGetLikesCount(post.id)
        handleIsLiked();
    }, [post])
    
    const handleGetLikesCount = async (postId: number) => {
        const response = await likesCount(postId);
        if(response.success){
            setCount(response.count);
        } else {
            setCountError("Error cargando el contador");
        }
    }

    const handleLike = async (postId: number) => {
        setError("")
        setLikeLoading(true);

        if(liked){
            // Quitar like
            const response = await unliked(postId);
            if(response.success){
                setLiked(false)
                handleGetLikesCount(postId);
            } 
            setLikeLoading(false);
        } else {
            const response = await setLike(postId);
            if(response.success){
                setLiked(true)
                setLikeLoading(false);
                handleGetLikesCount(postId);
            }
        }

        setLikeLoading(false);
    }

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
        <>
        {/*Tarjeta: fondo blanco, borde, separación entre tarjetas*/}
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
                        <Link key={tag} to={`/tendencias/${tag}`} className="text-sm font-semibold hover:underline">
                            #{tag}
                        </Link>
                    ))}
                </div>
            )}

            {/* Footer: likes y comentarios */}
            <div className="flex gap-4 pt-1">
                <button 
                    disabled={likeLoading}
                    className={`flex items-center gap-1 text-xs transition-colors ${
                        liked 
                            ? "text-red-500 font-medium" 
                            : "text-muted-foreground hover:text-primary"
                    }`}
                    onClick={() => handleLike(post.id)}
                >
                    <Heart size={15} />
                    {count}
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
        </>
    );
}
