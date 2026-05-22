import { createSlice } from '@reduxjs/toolkit';

const authSlice = createSlice({
    name: 'auth',
    initialState: {
        user: (() => {
            try {
                const user = localStorage.getItem('user');
                return user ? JSON.parse(user) : null;
            } catch (e) {
                return null;
            }
        })(),
        token: localStorage.getItem('token') || null,
        role: localStorage.getItem('role') || null,
    },
    reducers: {
        setAuth: (state, { payload }) => {
            state.user = payload.user;
            state.token = payload.token;
            state.role = payload.role;
            localStorage.setItem('user', JSON.stringify(payload.user));
            localStorage.setItem('token', payload.token);
            localStorage.setItem('role', payload.role);
        },
        logout: (state) => {
            state.user = null;
            state.token = null;
            state.role = null;
            localStorage.removeItem('user');
            localStorage.removeItem('token');
            localStorage.removeItem('role');
        },
    },
});

export const { setAuth, logout } = authSlice.actions;
export default authSlice.reducer;
