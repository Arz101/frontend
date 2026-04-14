import { api } from "./api-interceptor";
import { type ProfileResponse, type AuthDto, type AuthResponse, type NewUser, type PostResponse, type UserResponse, type ProfileStats, type CommentsResponse, type UserFound, type UserNode } from "@/types";

export const login = async (auth: AuthDto) => {
  try {
    const {data} = await api.post<AuthResponse>("/auth/login", auth, {
      headers: {
        "Content-Type": "application/json",
      },
      withCredentials: true,
    });

    localStorage.setItem("access-token", data.access_token);
    localStorage.setItem("refresh-token", data.refresh_token)

    return { success: true, token: data.access_token };
  } catch (err) {
    console.error("Error de login:", err);

    return { success: false, error: "Unauthorized" };
  }
}

export const register = async (user: NewUser) => {
    try{
        const { data } = await api.post<UserResponse>("/user/register", user,{
            headers:{
                "Content-Type" : "application/json"
            }
        });
        return {success: true, user: data};
    } catch (err) {
        console.error("Register error:", err);
        return {success:false}
    }
}

export const feed = async () => {
    try{
        const { data } = await api.get<PostResponse[]>("posts/feed");
        return {success: true, posts: data}
    } catch (err) {
        console.error("Error: ", err);
        return { success: false , posts: []}
    }
}

export const userProfile = async () => {
    try{
        const { data } = await api.get<ProfileResponse>("/profiles/me");
        return { success: true, profile:data}
    } catch (err){
        console.error("Error", err);
        return { success: false}
    }
}

export const profileStats = async () => {
    try{
        const {data} = await api.get<ProfileStats>("/profiles/me/stats")
        return { success: true, stats:data}
    } catch (err) {
        console.error("Error", err);
        return { success: false}
    }
}

export const usersPosts = async () => {
    try{
        const { data } = await api.get<PostResponse[]>("/posts/me")
        return { success: true, posts:data}
    } catch (err){
        console.error("Error: ", err)
        return {success: false, posts:[]}
    }
}

export const getComments = async (postId: number) => {
    try{
        const { data } = await api.get<CommentsResponse[]>(`/comments/${postId}`);
        return { success: true, comments:data}
    } catch (err) {
        return { success: false, comments:[]}
    }
}

export const getReplies = async (commentId: number | null) => {
    try{
        if (commentId === null) return {success: false , replies:[]}
        const { data } = await api.get<CommentsResponse[]>(`comments/reply/${commentId}`)
        return {success: true, replies: data}
    } catch (err){
        return {success:false, replies:[]}
    }
}

export const searchUser = async (query: string) => {
    try{
        const { data } = await api.get<UserFound[]>(`users/find/${query}`)
        return { success: true, users:data}
    } catch(err){
        return { success: false, users:[]}
    }
}

export const userProfiles = async (username: string) => {
    try{
        const { data } = await api.get<ProfileResponse>(`profiles/search?username=${username}`)
        return {success:true, profile:data}
    } catch (err) {
        return {success:false}
    }
}

export const userPosts = async (username: string) => {
    try{
        const { data } = await api.get<PostResponse[]>(`/posts?username=${username}`)
        return {success:true, posts:data}
    } catch (err) {
        return {success:false, posts:[]}
    }
}

export const userStats = async (username: string) => {
    try{
        const {data} = await api.get<ProfileStats>(`/profiles/${username}/stats`)
        return {success:true, stats:data}
    } catch(err){
        return {success:false}
    }
}

export const followUser = async (username: string) => {
    try {
        await api.post(`/follows?username=${username}`)
        return { success: true }
    } catch (err) {
        return { success: false }
    }
}

export const unfollowUser = async (username: string) => {
    try {
        await api.delete(`/follows?username=${username}`)
        return { success: true }
    } catch (err) {
        return { success: false }
    }
}

export const isFollowingCheck = async (username: string) => {
    try{
        const {data} = await api.get(`follows/check?username=${username}`);
        return {success:true, check:data.message}
    } catch (err){
        return {success:false}
    }
}

export const timeline = async () => {
    try{
        const { data } = await api.get<PostResponse[]>("posts/timeline");
        return {success: true, posts: data}
    } catch (err) {
        console.error("Error: ", err);
        return { success: false , posts: []}
    }
}

export const suggestion = async () => {
    try{
        const { data } = await api.get<UserNode[]>("/follows/suggestions");
        return { success: true, users:data}
    } catch(err){
        return {success:true, users:[]}
    }
}