import { baseApi } from "../../services/API";

const supportApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    // Support tickets
    getSupportTickets: builder.query({
      query: (params) => ({
        url: "support/tickets/",
        method: "GET",
        params,
      }),
      providesTags: ["SupportTickets"],
    }),

    createSupportTicket: builder.mutation({
      query: (data) => ({
        url: "support/tickets/",
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["SupportTickets"],
    }),

    getSupportTicket: builder.query({
      query: (id) => `support/tickets/${id}/`,
      providesTags: (result, error, id) => [{ type: "SupportTickets", id }],
    }),
  }),
});

export const {
  useGetSupportTicketsQuery,
  useCreateSupportTicketMutation,
  useGetSupportTicketQuery,
} = supportApi;