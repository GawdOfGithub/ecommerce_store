import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    toast: {
        isOpen: false,
        message: '',
        type: 'success'
    }
}

const uiSlice = createSlice({
    name: 'ui',
    initialState,
    reducers: {
        // 👇 THIS MUST BE 'showToast' (Capital T), NOT 'showtoast'
        showToast: (state, action) => {
            state.toast.isOpen = true;
            state.toast.message = action.payload.message;
            state.toast.type = action.payload.type || 'success';
        },
        // 👇 THIS MUST BE 'hideToast' (Capital T)
        hideToast: (state) => {
            state.toast.isOpen = false;
        }
    }
})

// 👇 These exports look for the exact names defined above
export const { showToast, hideToast } = uiSlice.actions;
export default uiSlice.reducer;