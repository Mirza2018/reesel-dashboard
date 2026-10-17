import { baseApi } from "../../services/API";

const healthApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    // Health check
    getHealth: builder.query({
      query: () => "health/",
    }),
  }),
});

export const { useGetHealthQuery } = healthApi;