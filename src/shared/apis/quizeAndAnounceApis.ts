import api from "../../config/api";
import type { Announcement, Quiz } from "../types/extra";



export const getQuize = async () => {
    const response = await api.get<Quiz[]>('quizzes');
    return response.data;
}


export const getAnnouncements = async () => {
    const response = await api.get<Announcement[]>('announcements');
    return response.data;
}
