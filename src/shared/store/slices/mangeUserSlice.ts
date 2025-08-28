import type { MangeUserState, User, UserCreate } from "@/shared/types/user";
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import {
    mangeUserGetAll as mangeUserGetAllApi,
    mangeUserCreate as mangeUserCreateApi,
    mangeUserUpdate as mangeUserUpdateApi,
    mangeUserDelete as mangeUserDeleteApi,
} from "../../apis/manegUserApis"

export const mangeUserGetAll = createAsyncThunk('mangeUser/getAll', async (_, { rejectWithValue }) => {
    try {
        const response = await mangeUserGetAllApi();
        return response;
    } catch (error: any) {
        return rejectWithValue(error.response?.data.data?.message || 'Failed to get users');
    }
});

export const mangeUserCreate = createAsyncThunk('mangeUser/create', async (user: UserCreate, { rejectWithValue }) => {
    try {
        const response = await mangeUserCreateApi(user);
        return response;
    } catch (error: any) {
        return rejectWithValue(error.response?.data?.message || 'Failed to create user');
    }
});

export const mangeUserUpdate = createAsyncThunk('mangeUser/update', async (user: User, { rejectWithValue }) => {
    try {
        const response = await mangeUserUpdateApi(user);
        return response;
    } catch (error: any) {
        return rejectWithValue(error.response?.data?.message || 'Failed to update user');
    }
});

export const mangeUserDelete = createAsyncThunk('mangeUser/delete', async (id: string, { rejectWithValue }) => {

    try {
        const response = await mangeUserDeleteApi(id);
        return response;
    } catch (error: any) {
        return rejectWithValue(error.response?.data?.message || 'Failed to delete user');
    }
});


const initialState: MangeUserState = {
    users: [],
    isLoading: false,
    error: null,
}


const mangeUserSlice = createSlice({
    name: 'mangeUser',
    initialState,
    reducers: {

    },
    extraReducers: (builder) => {
        // get All Users
        builder.addCase(mangeUserGetAll.pending, (state) => {
            state.isLoading = true;
        });
        builder.addCase(mangeUserGetAll.fulfilled, (state, action) => {
            state.isLoading = false;
            state.users = action.payload.data;
        });
        builder.addCase(mangeUserGetAll.rejected, (state, action) => {
            state.isLoading = false;
            state.error = action.payload as string;
        });

        // create User
        builder.addCase(mangeUserCreate.pending, (state) => {
            state.isLoading = true;
        });
        builder.addCase(mangeUserCreate.fulfilled, (state, action) => {
            state.isLoading = false;
            state.users.push(action.payload.data);
        });
        builder.addCase(mangeUserCreate.rejected, (state, action) => {
            state.isLoading = false;
            state.error = action.payload as string;
        });

        // update User
        builder.addCase(mangeUserUpdate.pending, (state) => {
            state.isLoading = true;
        });
        builder.addCase(mangeUserUpdate.fulfilled, (state, action) => {
            state.isLoading = false;
            state.users = state.users.map((user) => user.email === action.payload.email ? action.payload : user);
        });
        builder.addCase(mangeUserUpdate.rejected, (state, action) => {
            state.isLoading = false;
            state.error = action.payload as string;
        });

        // delete User
        builder.addCase(mangeUserDelete.pending, (state) => {
            state.isLoading = true;
        });
        builder.addCase(mangeUserDelete.fulfilled, (state, action) => {
            state.isLoading = false;
            state.users = state.users.filter((user) => user._id !== action.payload._id);
        });
        builder.addCase(mangeUserDelete.rejected, (state, action) => {
            state.isLoading = false;
            state.error = action.payload as string;
        });
    },
});

export const { } = mangeUserSlice.actions;
export default mangeUserSlice.reducer;