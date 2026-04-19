import type { CreatePosts, PostResponse } from "@/types";
import { api } from "./api-interceptor";


export const timeline = async () => {
    try{
        const { data } = await api.get<PostResponse[]>("posts/timeline");
        return {success: true, posts: data}
    } catch (err) {
        console.error("Error: ", err);
        return { success: false , posts: []}
    }
}

export const targetPosts = async (username: string) => {
    try{
        const { data } = await api.get<PostResponse[]>(`/posts?username=${username}`)
        return {success:true, posts:data}
    } catch (err) {
        return {success:false, posts:[]}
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

export const feed = async () => {
    try{
        const { data } = await api.get<PostResponse[]>("posts/feed");
        return {success: true, posts: data}
    } catch (err) {
        console.error("Error: ", err);
        return { success: false , posts: []}
    }
}

export const postsByTags = async (hashtag: string) => {
    try {
        const { data } = await api.get<PostResponse[]>(`posts/hashtags/${hashtag}/popular`)
        return {success: true, posts: data}
    } catch (err) {
        console.error("Error: ", err);
        return { success: false , posts: []}
    }
}
 

export const postsLiked = async () => {
    try{
        const { data } = await api.get<PostResponse[]>(`posts/liked`);
        return {success: true, posts: data}
    } catch (err) {
        console.error("Error: ", err);
        return { success: false , posts: []}
    }
}

export const createPost = async (post: CreatePosts) => {
    try{
        const { data } = await api.post<PostResponse>("/posts", post)
        return {success: true, post:data}
    } catch (err) {
        console.error("Error: ", err);
        return { success: false }
    }
}

export const uploadImagenPost = async (postId: number, form: FormData) => {
    try{
        await api.post(`posts/${postId}/image`, form);
        return { success: true}
    } catch(err) {
        console.error("error:", err);
        return {success:false}
    }
}