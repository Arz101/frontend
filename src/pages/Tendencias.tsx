import type { PostResponse } from "@/types";
import { useEffect, useState } from "react";
import { postsByTags } from "@/api/posts-api";
import PostCard from "@/components/PostCard";
import LeftSidebar from "@/components/LeftSidebar";
import RightSidebar from "@/components/RightSidebar";
import Navbar from "@/components/Navbar";
import { useParams } from "react-router-dom";


export default function Tendencias() {
    const { tag } = useParams<{tag: string}>();
    const [error, setError] = useState("")
    const [posts, setPost] = useState<PostResponse[]>([])

    useEffect(() => {
        if (!tag) return;
        const handleGetPosts = async (tag: string) => {
            setError("")
            const response = await postsByTags(tag);
            if (response.success) {
                setPost(response.posts);
            } else {
                setError("No se pudieron cargar los posts")
            }
        }

        const handleCoCurrenceTags = async (tag: string) => {
            
        }
        handleGetPosts(tag);
        handleCoCurrenceTags(tag);
    }, [tag])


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
    )
}