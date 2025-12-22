import { api } from "./baseApi";
import type {
  Activity,
  CreateActivityRequest,
  UpdateActivityRequest,
} from "~/types/activity";

export const activityApi = api.injectEndpoints({
    endpoints: (builder) => ({
        getUserActivities: builder.query<{ activities: Activity[] }, void>({
            query: () => "/api/activities",
            providesTags: ["Activity"],
        }),
        getActivity: builder.query<{ activity: Activity }, string>({
            query: (id) => `/api/activities/${id}`,
            providesTags: (_result, _error, id) => [{ type: "Activity", id }],
        }),
        createActivity: builder.mutation<
            { message: string; activity: Activity },
            CreateActivityRequest
        >({
            query: (activity) => ({
                url: "/api/activities",
                method: "POST",
                body: activity,
            }),
            invalidatesTags: ["Activity"],
        }),
        updateActivity: builder.mutation<
            { message: string; activity: Activity },
            { id: string; data: UpdateActivityRequest }
        >({
            query: ({ id, data }) => ({
                url: `/api/activities/${id}`,
                method: "PUT",
                body: data,
            }),
            invalidatesTags: (_result, _error, { id }) => [
                "Activity",
                { type: "Activity", id },
            ],
        }),
        deleteActivity: builder.mutation<{ message: string }, string>({
            query: (id) => ({
                url: `/api/activities/${id}`,
                method: "DELETE",
                body: undefined,
            }),
            invalidatesTags: ["Activity"],
        }),
        deleteAllActivities: builder.mutation<{ message: string }, void>({
            query: () => ({
                url: "/api/activities/all/bulk",
                method: "DELETE",
            }),
            invalidatesTags: ["Activity"],
        }),
        seedActivities: builder.mutation<{ message: string }, void>({
            query: () => ({
                url: "/api/activities/seed",
                method: "POST",
            }),
            invalidatesTags: ["Activity"],
        }),
    }),
});

export const {
    useGetUserActivitiesQuery,
    useGetActivityQuery,
    useCreateActivityMutation,
    useUpdateActivityMutation,
    useDeleteActivityMutation,
    useDeleteAllActivitiesMutation,
    useSeedActivitiesMutation,
} = activityApi;
