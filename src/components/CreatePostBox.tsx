import { createPost, uploadImagenPost } from "@/api/posts-api";
import type { CreatePosts } from "@/types";
import { useState } from "react";


export default function CreatePostBox() {
    const [description, setDescription] = useState("");
    const [tags, setTags] = useState<string[]>([]);
    const [error, setError] = useState("")
    const [image, setImage] = useState<File | null>(null);
    const [errorImg, setErrorImg] = useState("")

    const handleCreatePost = async () => {
        setError("")
        setErrorImg("")
        const hashtags = description.match(/#\w+/g)?.map(t => t.slice(1)) ?? []
        const clean = description.replace(/#\w+/g, "").trim()
        const post: CreatePosts = {description: clean, picture: null ,hashtags};
        const response = await createPost(post);
        if(response.success){
            setDescription("")
            setTags([])
            setImage(null)
            setErrorImg("")
        } else {
            setError("No se pudo crear el post")
        }
        
        if(image && response.post){
            const form = new FormData();
            form.append("file" , image);
            const imageRes = await uploadImagenPost(response.post.post.id ,form);
            if(!imageRes.success){
                setErrorImg("Error al subir la imagen")
            }
        }
    }

    return (
        <div className="rounded-xl border bg-card p-4 shadow-sm space-y-3">
            <textarea
                rows={3}
                value={description}
                onChange={(e) => {
                        setDescription(e.target.value)
                        setTags(e.target.value.match(/#\w+/g)?.map(t => t.slice(1)) ?? [])
                }}
                placeholder="¿Qué estás pensando? Usa #hashtags"
                className="w-full resize-none rounded-lg border bg-background px-3 py-2 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
            />

            {tags && tags.length > 0 && (
                <div className="flex flex-wrap gap-1">
                    {tags.map(tag => (
                        <span key={tag} className="text-xs text-primary font-medium">#{tag}</span>
                    ))}
                </div>
            )}

            <div className="flex items-center justify-between">
                <label className="flex items-center gap-2 cursor-pointer text-sm text-muted-foreground hover:text-foreground transition-colors">
                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                        <rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="m21 15-5-5L5 21"/>
                    </svg>
                    {image ? image.name : "Agregar imagen"}
                    <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) => setImage(e.target.files?.[0] ?? null)}
                    />
                </label>

                <button
                    type="button"
                    onClick={handleCreatePost}
                    disabled={!description.trim()}
                    className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    Publicar
                </button>
            </div>
            {error && <p className="text-sm text-destructive text-center">{error}</p>}
            {errorImg && <p className="text-sm text-destructive text-center">{errorImg}</p>}
        </div>
    )
}