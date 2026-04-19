import { api } from "./api-interceptor";
import type { AuthDto, AuthResponse, NewUser, UserResponse, CommentsResponse, UserFound } from "@/types";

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

export const setLike = async (postId: number) => {
    try{
        await api.post(`/${postId}/like`)
        return { success: true }
    } catch (err) {
        return { success: false }
    }
}

export const unliked = async (postId: number) => {
    try{
        await api.delete(`/${postId}/like`)
        return { success: true }
    } catch(err) {
        return {success:false}
    }
}

export const isLiked = async (postId: number) => {
    try {
        const { data } = await api.get(`${postId}/liked`)
        return { success: true, check: data.message}
    } catch (err) {
        return { success: false }
    }
}

export const likesCount = async (postId: number) => {
    try{
        const { data } = await api.get(`${postId}/likes/count`);
        return {success:true, count:data.likes}
    } catch (err) {
        return {success:false}
    }
}