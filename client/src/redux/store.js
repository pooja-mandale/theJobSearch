import { configureStore } from '@reduxjs/toolkit';
import { userApi } from './apis/userApi';
import { adminApi } from './apis/adminApi';
import authReducer from './slices/authSlice';

export const store = configureStore({
    reducer: {
        auth: authReducer,
        [userApi.reducerPath]: userApi.reducer,
        [adminApi.reducerPath]: adminApi.reducer,
    },
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware().concat(userApi.middleware, adminApi.middleware),
});
