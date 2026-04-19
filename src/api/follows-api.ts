import type { UserFound, UserNode } from "@/types"
import { api } from "./api-interceptor"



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


export const suggestion = async () => {
    try{
        const { data } = await api.get<UserNode[]>("/follows/suggestions");
        return { success: true, users:data}
    } catch(err){
        return {success:true, users:[]}
    }
}

export const followRequests = async () => {
    try{
        const { data } = await api.get<UserFound[]>("/follows/requests");
        return { success: true, users:data}
    } catch(err){
        return {success:true, users:[]}
    }
}

export const acceptFollowRequest = async (userId: number) => {
    try{
        await api.post(`/follows/accept/${userId}`);
        return {success: true}
    } catch (err) {
        return {success:false}
    }
}

export const declineFollowRequest = async(userId: number) => {
    try {
        await api.delete(`/follows/${userId}/decline`)
        return {success:true}
    } catch(err) {
        return {success:false}
    }
}