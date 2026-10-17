import { baseApi } from "../../services/API";

const bettingApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    // Bang for buck
    getBangForBuck: builder.query({
      query: (sport) => `betting/bang_for_buck/?sport=${sport}`,
      providesTags: ["Betting"],
    }),

    // Daily picks
    getDailyPicks: builder.query({
      query: () => "betting/daily_picks/",
      providesTags: ["Betting"],
    }),

    // Pick of the day
    getPickOfTheDay: builder.query({
      query: () => "betting/pick_of_the_day/",
      providesTags: ["Betting"],
    }),

    // Build parlay
    buildParlay: builder.mutation({
      query: (data) => ({
        url: "betting/build_parlay/",
        method: "POST",
        body: data,
      }),
    }),

    // My parlays
    getMyParlays: builder.query({
      query: () => "betting/my_parlays/",
      providesTags: ["Parlays"],
    }),

    // Stored picks
    getStoredPicks: builder.query({
      query: () => "betting/stored_picks/",
      providesTags: ["Picks"],
    }),

    // Live tracking
    getLiveTracking: builder.query({
      query: () => "betting/live_tracking/",
      providesTags: ["Tracking"],
    }),

    // Toggle save pick
    toggleSavePick: builder.mutation({
      query: (pickId) => ({
        url: `betting/${pickId}/toggle_save/`,
        method: "POST",
      }),
      invalidatesTags: ["Picks"],
    }),

    // Send parlay to tracking
    sendParlayToTracking: builder.mutation({
      query: (parlayId) => ({
        url: `betting/${parlayId}/send_to_tracking/`,
        method: "POST",
      }),
      invalidatesTags: ["Parlays", "Tracking"],
    }),
  }),
});

export const {
  useGetBangForBuckQuery,
  useGetDailyPicksQuery,
  useGetPickOfTheDayQuery,
  useBuildParlayMutation,
  useGetMyParlaysQuery,
  useGetStoredPicksQuery,
  useGetLiveTrackingQuery,
  useToggleSavePickMutation,
  useSendParlayToTrackingMutation,
} = bettingApi;