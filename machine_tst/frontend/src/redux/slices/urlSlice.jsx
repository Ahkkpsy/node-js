import { createSlice } from "@reduxjs/toolkit";

export const urlSlice = createSlice({
    name: "url",

    initialState: {
        urls: [],
        loading: false,
        error: null
    },

    reducers: {
        setUrls: (state, action) => {
            state.urls = action.payload;
        },

        addUrl: (state, action) => {
            state.urls.push(action.payload);
        },

        updateUrl: (state, action) => {
            const updatedUrl = action.payload;

            const index = state.urls.findIndex(
                (item) => item.id === updatedUrl.id
            );

            if (index !== -1) {
                state.urls[index] = updatedUrl;
            }
        },

        deleteUrl: (state, action) => {
            state.urls = state.urls.filter(
                (item) => item.id !== action.payload
            );
        }
    }
});

export const {
    setUrls,
    addUrl,
    updateUrl,
    deleteUrl
} = urlSlice.actions;

export default urlSlice.reducer;