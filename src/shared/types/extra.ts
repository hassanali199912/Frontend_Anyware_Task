
export interface Quiz {
  _id: string;
  title: string;
  course: string;
  topic: string;
  dueDate: string;

}

export interface Assignment {
  _id: string;
  title: string;
  course: string;
  topic: string;
  dueDate: string;
  description?: string;
  totalPoints: number;

}


export interface QuizeState {
  quizes: Quiz[];
  isLoading: boolean;
  error: string | null;
}

export interface AnnouncsmentState {
  Announcsments: Announcement[];
  isLoading: boolean;
  error: string | null;
}



export interface Announcement {
  _id: string;
  title: string;
  content: string;
  course: string;
  priority: string;
  category: string;
  isActive: boolean;
  author: string;
}