import type { AnnouncsmentState } from "../../types/extra";
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { getAnnouncements as getAnnouncsmentApi } from "../../apis/quizeAndAnounceApis";




export const getAnnouncsment = createAsyncThunk('Announcsment/getAnnouncsment', async (_, { rejectWithValue }) => {
    try {
        const response = await getAnnouncsmentApi();
        return response;
    } catch (error: any) {
        return rejectWithValue(error.response?.data?.message || 'Failed to get Announcsment');
    }
})


const initialState: AnnouncsmentState = {
    Announcsments: [],
    isLoading: false,
    error: null
}


const AnnouncsmentSlice = createSlice({
    name: 'Announcsment',
    initialState,
    reducers: {

    },
    extraReducers: (builder) => {
        builder.addCase(getAnnouncsment.pending, (state) => {
            state.isLoading = true;
        });
        builder.addCase(getAnnouncsment.fulfilled, (state, action) => {
            state.isLoading = false;
            state.Announcsments = action.payload.data;
        });
        builder.addCase(getAnnouncsment.rejected, (state, action) => {
            state.isLoading = false;
            state.error = action.payload as string;
        });
    }
})


export const { } = AnnouncsmentSlice.actions;

export default AnnouncsmentSlice.reducer;





