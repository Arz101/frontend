import { getReplies } from "@/api/api";
import type { CommentsResponse } from "@/types";
import { ChatCircle } from "@phosphor-icons/react";
import { useState } from "react";
import { Link } from "react-router";
import CreateCommnetBox from "./CreateCommentBox";



export default function CommentCard ({ comment } : { comment : CommentsResponse}) {
    const [replies, setReplies] = useState<CommentsResponse[]>()
    const [error, setError] = useState("");
    const [pressed, setPressed] = useState<number | null>(null);

    const formattedDate = new Date(comment.datecreated).toLocaleDateString("es-ES", {
        day: "numeric",
        month: "short",
        year: "numeric",
    });

    const handleGetReplies = async (parentId: number | null) => {
        setError("");
        setPressed(pressed === parentId ? null : parentId);
    
        const response = await getReplies(parentId);

        if(response.success){
            setReplies(response.replies);
        } else {
            setError("Error al cargar las respuestas");
        }
    }

    return (
        <div className="border border-border bg-background rounded-none p-4 space-y-3">
            <div className="flex items-center gap-3">
                <div className="size-9 rounded-full bg-primary/10 flex items-center justify-center text-sm font-semibold text-primary">
                    {comment.username[0].toUpperCase()}
                </div>
                <div>
                    <Link to={`/user/${comment.username}`} className="text-sm font-semibold hover:underline">
                        {comment.username}
                    </Link>
                    <p className="text-xs text-muted-foreground">{formattedDate}</p>
                </div>
            </div>

            <p className="text-sm">{comment.content}</p>
            {comment.avatar && (
                <img
                    src={comment.avatar}
                    alt="comment"
                    className="w-full rounded-none object-cover max-h-96"
                />
            )}

            <div className="flex gap-4 pt-1">
                <button className="flex items-center gap-1 text-xs text-muted-foreground hover:text-primary transition-colors"
                    onClick={() => {
                        handleGetReplies(comment.id); 
                    }
                }
                >
                    <ChatCircle size={15} />
                    {comment.replies}
                </button> 
            </div>
            
            {pressed && (
                <main className="space-y-4">
                    {error && <p className="text-sm text-destructive text-center">{error}</p>}
                    {replies?.map((item) => (
                        <CommentCard key={item.id} comment={item} />
                    ))}
                </main>
            )}
        </div>
    )
}