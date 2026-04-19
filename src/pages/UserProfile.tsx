import { followUser, unfollowUser, isFollowingCheck } from "@/api/follows-api";
import {userProfiles, userStats} from "@/api/profiles-api"
import { targetPosts } from "@/api/posts-api";
import { type ProfileStats, type PostResponse, type ProfileResponse } from "@/types";
import { useEffect, useState } from "react";
import { useParams } from "react-router";
import Navbar from "../components/Navbar";
import LeftSidebar from "../components/LeftSidebar";
import PostCard from "@/components/PostCard";

export default function UserProfile() {
    const { username } = useParams<{ username: string }>();
    const [profile, setProfile] = useState<ProfileResponse>();
    const [posts, setPosts] = useState<PostResponse[]>();
    const [stats, setStats] = useState<ProfileStats>();
    const [error, setError] = useState("");
    const [postsError, setPostsError] = useState("");
    const [statsError, setStatsError] = useState("");
    const [isFollowing, setIsFollowing] = useState(false);
    const [followLoading, setFollowLoading] = useState(false);

    useEffect(() => {
        if (!username) return;
        const load = async () => {
            const response = await userProfiles(username);
            if (response.success) {
                setProfile(response.profile);
            } else {
                setError("No se pudo cargar el perfil");
            }

            const postResponse = await targetPosts(username);
            if(postResponse.success){
                setPosts(postResponse.posts)
            } else {
                setPostsError("No se pudieron cargar los posts");
            }

            const statsResponse = await userStats(username);
            if(statsResponse.success){
                setStats(statsResponse.stats)
            } else {
                setStatsError("No se pudieron cargar los stats")
            }

            const isFollow = await isFollowingCheck(username);
            if(isFollow.success){
                setIsFollowing(isFollow.check)
            }
        };
        load();
    }, [username]);

    const handleFollow = async () => {
        if (!username) return;
        setFollowLoading(true);
        if (isFollowing) {
            const response = await unfollowUser(username);
            if (response.success) {
                setIsFollowing(false);
                setStats(prev => prev ? { ...prev, followers: prev.followers - 1 } : prev);
            }
        } else {
            const response = await followUser(username);
            if (response.success) {
                setIsFollowing(true);
                setStats(prev => prev ? { ...prev, followers: prev.followers + 1 } : prev);
            }
        }
        setFollowLoading(false);
    };

    return (
        <>
            <Navbar />
            <div className="min-h-screen bg-muted/30 pt-20 pb-6">
                <div className="mx-auto max-w-5xl grid grid-cols-[220px_1fr] gap-6 px-4">
                    <LeftSidebar />

                    <main className="space-y-4">
                        {error && <p className="text-sm text-destructive">{error}</p>}

                        <div className="border border-border bg-background p-6 space-y-4">
                            <div className="flex items-center justify-between gap-5">
                                {profile?.avatarUrl ? (
                                    <img
                                        src={profile.avatarUrl}
                                        alt="avatar"
                                        className="size-20 rounded-full object-cover"
                                    />
                                ) : (
                                    <div className="size-20 rounded-full bg-primary/10 flex items-center justify-center text-2xl font-bold text-primary">
                                        {profile?.name?.[0]?.toUpperCase() ?? username?.[0]?.toUpperCase() ?? "?"}
                                    </div>
                                )}

                                <div className="space-y-1">
                                    <p className="text-lg font-bold">
                                        {profile?.name} {profile?.lastname}
                                    </p>
                                    <p className="text-sm text-muted-foreground">@{username}</p>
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

                                <button
                                    onClick={handleFollow}
                                    disabled={followLoading}
                                    className={`px-4 py-1.5 text-sm font-medium border transition-colors disabled:opacity-50 ${
                                        isFollowing
                                            ? "border-border text-muted-foreground hover:text-destructive hover:border-destructive"
                                            : "border-primary text-primary hover:bg-primary hover:text-primary-foreground"
                                    }`}
                                >
                                    {isFollowing ? "Siguiendo" : "Seguir"}
                                </button>
                            </div>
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
                            </div>
                        </div>
                        {postsError && <p className="text-xs text-destructive">{postsError}</p>}
                        
                        {posts?.map((item) => (
                            <PostCard key={item.post.id} item={item} />
                        ))}
                    </main>
                </div>
            </div>
        </>
    );
}
