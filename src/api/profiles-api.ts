import type { ProfileResponse, ProfileStats } from "@/types";
import { api } from "./api-interceptor";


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


export const userProfiles = async (username: string) => {
    try{
        const { data } = await api.get<ProfileResponse>(`profiles/search?username=${username}`)
        return {success:true, profile:data}
    } catch (err) {
        return {success:false}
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