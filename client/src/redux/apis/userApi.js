import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const userApi = createApi({
    reducerPath: 'userApi',
    baseQuery: fetchBaseQuery({ 
        baseUrl: `${import.meta.env.VITE_API_URL || 'https://thesearchjob.com'}/api`,
        prepareHeaders: (headers, { getState }) => {
            const token = getState().auth.token || localStorage.getItem('token');
            if (token) {
                headers.set('authorization', `Bearer ${token}`);
            }
            return headers;
        },
    }),
    tagTypes: ['User', 'Job', 'EmployerJobs', 'Applicants'],
    endpoints: (builder) => ({
        login: builder.mutation({
            query: (credentials) => ({
                url: '/auth/login',
                method: 'POST',
                body: credentials,
            }),
        }),
        register: builder.mutation({
            query: (data) => ({
                url: '/auth/register',
                method: 'POST',
                body: data,
            }),
        }),
        sendOTP: builder.mutation({
            query: (data) => ({
                url: '/auth/send-otp',
                method: 'POST',
                body: data,
            }),
        }),
        verifyOTP: builder.mutation({
            query: (data) => ({
                url: '/auth/verify-otp',
                method: 'POST',
                body: data,
            }),
        }),
        getProfile: builder.query({
            query: () => '/users/profile',
            providesTags: ['User'],
        }),
        updateProfile: builder.mutation({
            query: (data) => ({
                url: '/users/profile',
                method: 'PUT',
                body: data,
            }),
            invalidatesTags: ['User'],
        }),
        updatePassword: builder.mutation({
            query: (data) => ({
                url: '/auth/update-password',
                method: 'PUT',
                body: data,
            }),
        }),
        getJobs: builder.query({
            query: (params) => `/jobs?location=${params?.location || ''}&keyword=${params?.keyword || ''}`,
            providesTags: ['Job'],
        }),
        postJob: builder.mutation({
            query: (data) => ({
                url: '/jobs/post',
                method: 'POST',
                body: data,
            }),
            invalidatesTags: ['Job', 'EmployerJobs'],
        }),
        applyJob: builder.mutation({
            query: ({ id, body }) => ({
                url: `/jobs/apply/${id}`,
                method: 'POST',
                body: body,
            }),
            invalidatesTags: ['Job', 'EmployerJobs', 'Applicants'],
        }),
        getEmployerJobs: builder.query({
            query: () => '/jobs/employer',
            providesTags: ['Job', 'EmployerJobs'],
        }),
        getJobApplicants: builder.query({
            query: (id) => `/jobs/${id}/applicants`,
            providesTags: ['Applicants'],
        }),
        deleteJob: builder.mutation({
            query: (id) => ({
                url: `/jobs/${id}`,
                method: 'DELETE',
            }),
            invalidatesTags: ['Job', 'EmployerJobs'],
        }),
        updateJob: builder.mutation({
            query: ({ id, ...data }) => ({
                url: `/jobs/${id}`,
                method: 'PUT',
                body: data,
            }),
            invalidatesTags: ['Job', 'EmployerJobs'],
        }),
        getAppliedJobs: builder.query({
            query: () => '/jobs/applied',
            providesTags: ['Job'],
        }),
        updateApplicationStatus: builder.mutation({
            query: ({ id, status }) => ({
                url: `/jobs/application/${id}/status`,
                method: 'PUT',
                body: { status },
            }),
            invalidatesTags: ['Applicants'],
        }),
        uploadImage: builder.mutation({
            query: (formData) => ({
                url: '/users/upload',
                method: 'POST',
                body: formData,
            }),
        }),
        submitContact: builder.mutation({
            query: (data) => ({
                url: '/contacts',
                method: 'POST',
                body: data,
            }),
        }),
    }),
});

export const { 
    useLoginMutation, 
    useRegisterMutation,
    useSendOTPMutation,
    useVerifyOTPMutation,
    useGetProfileQuery, 
    useUpdateProfileMutation,
    useUpdatePasswordMutation,
    useGetJobsQuery,
    useGetAppliedJobsQuery,
    usePostJobMutation,
    useApplyJobMutation,
    useGetEmployerJobsQuery,
    useGetJobApplicantsQuery,
    useDeleteJobMutation,
    useUpdateJobMutation,
    useUpdateApplicationStatusMutation,
    useUploadImageMutation,
    useSubmitContactMutation
} = userApi;
