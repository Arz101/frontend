import type { PostResponse } from "@/types";
import { useEffect, useState } from "react";
import { feed } from "@/api/api";
import PostCard from "@/components/PostCard";
import LeftSidebar from "@/components/LeftSidebar";
import RightSidebar from "@/components/RightSidebar";
import Navbar from "@/components/Navbar";
import LeftSidebarOut from "@/components/LeftSidebarOut";

export default function Feed() {
    const [error, setError] = useState("")
    const [posts, setPost] = useState<PostResponse[]>([])

    useEffect(() => {
        const handleGetPosts = async () => {
            setError("")
            const response = await feed();
            if (response.success) {
                setPost(response.posts);
            } else {
                setError("No se pudieron cargar los posts")
            }
        }
        handleGetPosts();
    }, [])

    // Extrae hashtags únicos ordenados por frecuencia
    const trendingHashtags = Object.entries(
        posts.flatMap(item => item.hashtags)
             .reduce((acc, tag) => ({ ...acc, [tag]: (acc[tag] ?? 0) + 1 }), {} as Record<string, number>)
    )
    .sort(([, a], [, b]) => b - a)
    .slice(0, 10)
    .map(([tag]) => tag)

    return (
        <>
            <Navbar/>
            <div className="min-h-screen bg-muted/30 pt-20 pb-6">
                <div className="mx-auto max-w-5xl grid grid-cols-[220px_1fr_220px] gap-6 px-4">

                    <LeftSidebar />

                    <main className="space-y-4">
                        {error && <p className="text-sm text-destructive text-center">{error}</p>}
                        {posts.map((item) => (
                            <PostCard key={item.post.id} item={item} />
                        ))}
                    </main>

                    <RightSidebar hashtags={trendingHashtags} />

                </div>
            </div>
        </>
    );
}
