

export type AuthDto = {
    username: string
    password: string
}

export type AuthResponse = {
    access_token: string
    refresh_token: string
}

export type NewUser = {
  username: string
  password: string
  email: string
}


export type UserResponse = {
    id: number
    username: string
    email: string
    status: string 
}

export type PostData = {
    id: number
    description: string
    picture: string
    username: string
    avatar: string | null
    likes: number
    comments: number
    datecreated: string
}

export type PostResponse = {
    post: PostData
    hashtags: string[]
}

export type ProfileResponse = {
    profileId: number
    name: string
    lastname: string
    birthday: string
    avatarUrl: string
    bio: string
    privateField: boolean
}

export type ProfileStats = {
    posts: number
    followers: number
    followeds: number
    requests: number
}

export type CommentsResponse = {
    id: number
    content: string
    datecreated: string
    username: string
    avatar: string | null
    parentId: number | null
    postId: number
    replies: number
}

export type UserFound = {
    id: number
    username: string
    avatarUrl: string | null
}

export type UserNode = {
    id: number
    username: string
    avatar: string | null
}

export type CreatePosts = {
    description: string
    picture: string | null
    hashtags: string[] | null
}