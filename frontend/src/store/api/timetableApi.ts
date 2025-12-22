import { api as baseApi } from "./baseApi";
import type { GenerateTimetableResponse, GetTimetableResponse } from "../../types/timetable";

export const timetableApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getCurrentTimetable: builder.query<GetTimetableResponse, void>({
      query: () => "/api/timetable/current",
      providesTags: ["Timetable"],
    }),
    generateTimetable: builder.mutation<GenerateTimetableResponse, void>({
      query: () => ({
        url: "/api/timetable/generate",
        method: "POST",
      }),
      invalidatesTags: ["Timetable"],
    }),
  }),
});

export const { useGetCurrentTimetableQuery, useGenerateTimetableMutation } = timetableApi;
