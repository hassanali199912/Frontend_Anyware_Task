import api from "../../config/api";
import type { User, UserCreate } from "../types/user";



export const mangeUserGetAll = async () => {
    const response = await api.get<User[]>('users');
    return response.data;
}

export const mangeUserCreate = async (user: UserCreate) => {
    const response = await api.post<User>('users', user);
    return response.data;
}

export const mangeUserUpdate = async (user: User) => {
    const response = await api.put<User>(`users/${user._id}`, user);
    return response.data;
}


export const mangeUserDelete = async (id: string) => {
    const response = await api.delete<User>(`users/${id}`);
    return response.data;
}



