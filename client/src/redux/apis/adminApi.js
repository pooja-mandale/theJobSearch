import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const adminApi = createApi({
    reducerPath: 'adminApi',
    baseQuery: fetchBaseQuery({ 
        baseUrl: `${import.meta.env.VITE_API_URL || 'https://thesearchjob.com'}/api/admin`,
        prepareHeaders: (headers, { getState }) => {
            const token = getState().auth.token || localStorage.getItem('token');
            if (token) {
                headers.set('authorization', `Bearer ${token}`);
            }
            return headers;
        },
    }),
    tagTypes: ['AdminUsers', 'AdminJobs', 'Stats', 'Contacts'],
    endpoints: (builder) => ({
        adminLogin: builder.mutation({
            query: (credentials) => ({
                url: '/../auth/admin/login',
                method: 'POST',
                body: credentials,
            }),
        }),
        adminRegister: builder.mutation({
            query: (credentials) => ({
                url: '/../auth/admin/register',
                method: 'POST',
                body: credentials,
            }),
        }),
        getUsers: builder.query({
            query: () => '/users',
            providesTags: ['AdminUsers'],
        }),
        toggleBlock: builder.mutation({
            query: (id) => ({
                url: `/users/${id}/block`,
                method: 'PUT',
            }),
            invalidatesTags: ['AdminUsers', 'Stats'],
        }),
        getJobs: builder.query({
            query: () => '/jobs',
            providesTags: ['AdminJobs'],
        }),
        updateJobStatus: builder.mutation({
            query: ({ id, status }) => ({
                url: `/jobs/${id}/status`,
                method: 'PUT',
                body: { status },
            }),
            invalidatesTags: ['AdminJobs', 'Stats'],
        }),
        deleteJob: builder.mutation({
            query: (id) => ({
                url: `/jobs/${id}`,
                method: 'DELETE',
            }),
            invalidatesTags: ['AdminJobs', 'Stats'],
        }),
        getStats: builder.query({
            query: () => '/stats',
            providesTags: ['Stats'],
        }),
        getContacts: builder.query({
            query: () => '/contacts',
            providesTags: ['Contacts'],
        }),
        deleteContact: builder.mutation({
            query: (id) => ({
                url: `/contacts/${id}`,
                method: 'DELETE',
            }),
            invalidatesTags: ['Contacts'],
        }),
    }),
});

export const { 
    useAdminLoginMutation,
    useAdminRegisterMutation,
    useGetUsersQuery,
    useToggleBlockMutation,
    useGetJobsQuery: useGetAdminJobsQuery,
    useUpdateJobStatusMutation,
    useDeleteJobMutation,
    useGetStatsQuery,
    useGetContactsQuery,
    useDeleteContactMutation
} = adminApi;
