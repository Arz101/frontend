import { useState, useEffect } from "react";
import { type UserFound, type PostResponse, type ProfileResponse, type ProfileStats } from "@/types";
import { userProfile, profileStats } from "@/api/profiles-api";
import { usersPosts } from "@/api/posts-api";
import LeftSidebar from "@/components/LeftSidebar";
import PostCard from "@/components/PostCard";
import Navbar from "@/components/Navbar";
import CreatePostBox from "@/components/CreatePostBox";
import { followRequests } from "@/api/follows-api";
import FollowRequestsModal from "@/components/FollowRequestsModal";


export default function Profile() {
    const [profile, setProfile] = useState<ProfileResponse>();
    const [stats, setStats] = useState<ProfileStats>();
    const [posts, setPosts] = useState<PostResponse[]>();
    const [requests, setRequests] = useState<UserFound[]>();

    const [showRequests, setShowRequest] = useState(false);
    
    const [error, setError] = useState("");
    const [statsError, setStatsError] = useState("")
    const [postsError, setPostsError] = useState("")
    const [requestError, setRequestsError] = useState("")
    
    useEffect(() => {
        const handleGetProfile = async () => {
            const profileResponse = await userProfile();
            if (profileResponse.success) {
                setProfile(profileResponse.profile)
            } else {
                setError("No se pudo cargar el perfil")
            }

            const statsResponse = await profileStats();
            if (statsResponse.success) {
                setStats(statsResponse.stats);
            } else {
                setStatsError("No se pudieron cargar los stats")
            }

            const postsResponse = await usersPosts();
            if(postsResponse.success){
                setPosts(postsResponse.posts)
            } else {
                setPostsError("No se pudieron cargar los posts")
            }

        }
        handleGetProfile()
    }, [])

    const handleGetUsersRequest = async () => {
        setShowRequest(prev => !prev)
        setRequestsError("")
        const requestResponse = await followRequests();
        if(requestResponse.success){
            setRequests(requestResponse.users)
        } else {
            setRequestsError("No se pudieron cargar las solicitudes");
        }
    }

    return (
        <>
        <Navbar/>
        <div className="min-h-screen bg-muted/30 pt-20 pb-6">
            <div className="mx-auto max-w-5xl grid grid-cols-[220px_1fr] gap-6 px-4">

                <LeftSidebar />

                <main className="space-y-4">
                    {error && <p className="text-sm text-destructive">{error}</p>}

                    {/* Cabecera del perfil */}
                    <div className="border border-border bg-background p-6 space-y-4">

                        <div className="flex items-center gap-5">
                            {/* Avatar */}
                            {profile?.avatarUrl ? (
                                <img
                                    src={profile.avatarUrl}
                                    alt="avatar"
                                    className="size-20 rounded-full object-cover"
                                />
                            ) : (
                                <div className="size-20 rounded-full bg-primary/10 flex items-center justify-center text-2xl font-bold text-primary">
                                    {profile?.name?.[0]?.toUpperCase() ?? "?"}
                                </div>
                            )}

                            {/* Nombre y bio */}
                            <div className="space-y-1">
                                <p className="text-lg font-bold">
                                    {profile?.name} {profile?.lastname}
                                </p>
                                {profile?.bio && (
                                    <p className="text-sm text-muted-foreground">{profile.bio}</p>
                                )}
                                {profile?.birthday && (
                                    <p className="text-xs text-muted-foreground">
                                        {new Date(profile.birthday).toLocaleDateString("es-ES", {
                                            day: "numeric", month: "long", year: "numeric"
                                        })}
                                    </p>
                                )}
                            </div>
                        </div>
                        

                        {/* Stats */}
                        {statsError && <p className="text-xs text-destructive">{statsError}</p>}
                        <div className="flex gap-6 justify-center border-t border-border pt-4">
                            <div className="text-center">
                                <p className="text-sm font-bold">{stats?.posts ?? "—"}</p>
                                <p className="text-xs text-muted-foreground">Posts</p>
                            </div>
                            <div className="text-center">
                                <p className="text-sm font-bold">{stats?.followers ?? "—"}</p>
                                <p className="text-xs text-muted-foreground">Seguidores</p>
                            </div>
                            <div className="text-center">
                                <p className="text-sm font-bold">{stats?.followeds ?? "—"}</p>
                                <p className="text-xs text-muted-foreground">Siguiendo</p>
                            </div>
                            {requestError && <p className="text-xs text-destructive">{requestError}</p>}
                            <button className="text-center transition-colors hover:bg-muted hover:text-foreground data-[active=true]:bg-muted data-[active=true]:text-foreground data-[active=true]:font-medium"
                                onClick={() => handleGetUsersRequest()}
                            >
                                <p className="text-sm font-bold">{stats?.requests ?? "—"}</p>
                                <p className="text-xs text-muted-foreground">solicitudes</p>
                            </button>
                        </div>
                    </div>
                    <CreatePostBox/>
                    {postsError && <p className="text-xs text-destructive">{postsError}</p>}
                    
                    {posts?.map((item) => (
                        <PostCard key={item.post.id} item={item} />
                    ))}
                </main>
                {showRequests && (
                    <FollowRequestsModal
                        requests={requests ?? []}
                        onClose={() => setShowRequest(false)}
                    />
                )}
            </div>
        </div>
        </>
    )
}
