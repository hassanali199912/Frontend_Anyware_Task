import type { QuizeState } from "../../types/extra";
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { getQuize as getQuizeApi } from "../../apis/quizeAndAnounceApis";




export const getQuize = createAsyncThunk('quize/getQuize', async (_, { rejectWithValue }) => {
    try {
        const response = await getQuizeApi();
        return response;
    } catch (error: any) {
        return rejectWithValue(error.response?.data?.message || 'Failed to get quize');
    }
})


const initialState: QuizeState = {
    quizes: [],
    isLoading: false,
    error: null
}


const quizeSlice = createSlice({
    name: 'quize',
    initialState,
    reducers: {

    },
    extraReducers: (builder) => {
        builder.addCase(getQuize.pending, (state) => {
            state.isLoading = true;
        });
        builder.addCase(getQuize.fulfilled, (state, action) => {
            state.isLoading = false;
            state.quizes = action.payload.data;
        });
        builder.addCase(getQuize.rejected, (state, action) => {
            state.isLoading = false;
            state.error = action.payload as string;
        });
    }
})


export const { } = quizeSlice.actions;

export default quizeSlice.reducer;





