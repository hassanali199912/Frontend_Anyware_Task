export interface User {
    email: string;
    fname: string;
    lname: string;
    role: 'ADMIN' | 'USER';
    _id?: string;
}

export interface UserCreate {
    email: string;
    fname: string;
    lname: string;
    role: 'CODEHASH' | 'CODEMODE';
    password: string;
}

export interface LoginCredentials {
    email: string;
    password: string;
}

export interface LoginResponse {
    success: boolean;
    status: number;
    message: string;
    data: {
        token: string;
        role: string;
        email: string;
        fname: string;
        lname: string;
    };
}

export interface AuthState {
    user: User | null;
    token: string | null;
    isAuthenticated: boolean;
    isLoading: boolean;
    error: string | null;
}

export interface MangeUserState {
    users: User[];
    isLoading: boolean;
    error: string | null;
}
