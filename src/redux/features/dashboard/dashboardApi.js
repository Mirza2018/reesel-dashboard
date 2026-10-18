import { baseApi } from "../../services/API";

const dashboardApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    // Dashboard Overview
    getDashboardOverview: builder.query({
      query: (growthFilter = "this_year") => {
        const filter =
          typeof growthFilter === "object"
            ? growthFilter?.growth_filter || "this_year"
            : growthFilter || "this_year";
        return {
          url: "dashboard/overview/",
          method: "GET",
          params: { growth_filter: filter },
        };
      },
      transformResponse: (response) => {
        // Automatically unwrap double-nested { data: { success: true, data: { ... } } }
        if (
          response?.data?.data &&
          typeof response.data.data === "object" &&
          !Array.isArray(response.data.data)
        ) {
          return {
            ...response,
            data: response.data.data,
          };
        }
        return response;
      },
      providesTags: ["Dashboard"],
    }),

    // Users
    getUsers: builder.query({
      query: (params) => ({
        url: "dashboard/users/",
        method: "GET",
        params,
      }),
      providesTags: ["Users"],
    }),
    getUserDetail: builder.query({
      query: (id) => ({
        url: `dashboard/users/${id}/`,
        method: "GET",
      }),
      providesTags: (result, error, id) => [{ type: "Users", id }],
    }),
    toggleUserStatus: builder.mutation({
      query: (id) => ({
        url: `dashboard/users/${id}/toggle_status/`,
        method: "POST",
      }),
      invalidatesTags: ["Users"],
    }),
    deleteUser: builder.mutation({
      query: (id) => ({
        url: `dashboard/users/${id}/`,
        method: "DELETE",
      }),
      invalidatesTags: ["Users"],
    }),

    // Communities
    getCommunities: builder.query({
      query: (params) => ({
        url: "dashboard/communities/",
        method: "GET",
        params,
      }),
      providesTags: ["Communities"],
    }),
    getCommunityDetail: builder.query({
      query: (id) => ({
        url: `dashboard/communities/${id}/`,
        method: "GET",
      }),
      providesTags: (result, error, id) => [{ type: "Communities", id }],
    }),
    deleteCommunity: builder.mutation({
      query: (id) => ({
        url: `dashboard/communities/${id}/`,
        method: "DELETE",
      }),
      invalidatesTags: ["Communities"],
    }),

    // Support
    getSupportTickets: builder.query({
      query: (params) => ({
        url: "dashboard/support/",
        method: "GET",
        params,
      }),
      providesTags: ["Support"],
    }),
    getSupportDetail: builder.query({
      query: (id) => ({
        url: `dashboard/support/${id}/`,
        method: "GET",
      }),
      providesTags: (result, error, id) => [{ type: "Support", id }],
    }),
    replySupportTicket: builder.mutation({
      query: ({ id, adminResponse, admin_response }) => ({
        url: `dashboard/support/${id}/`,
        method: "PATCH",
        body: { admin_response: admin_response ?? adminResponse },
      }),
      invalidatesTags: ["Support"],
    }),

    // Pages (CMS)
    getPages: builder.query({
      query: () => ({
        url: "dashboard/pages/",
        method: "GET",
      }),
      providesTags: ["Pages"],
    }),
    getPage: builder.query({
      query: (slug) => ({
        url: `dashboard/pages/${slug}/`,
        method: "GET",
      }),
      providesTags: (result, error, slug) => [{ type: "Pages", id: slug }],
    }),
    updatePage: builder.mutation({
      query: ({ slug, data }) => ({
        url: `dashboard/pages/${slug}/`,
        method: "PATCH",
        body: data,
      }),
      invalidatesTags: (result, error, { slug }) => [{ type: "Pages", id: slug }, "Pages"],
    }),
    updatePageContent: builder.mutation({
      query: ({ slug, content }) => ({
        url: `dashboard/pages/${slug}/update_content/`,
        method: "POST",
        body: { content },
      }),
      invalidatesTags: (result, error, { slug }) => [{ type: "Pages", id: slug }, "Pages"],
    }),
  }),
});

export const {
  useGetDashboardOverviewQuery,
  useGetUsersQuery,
  useGetUserDetailQuery,
  useToggleUserStatusMutation,
  useDeleteUserMutation,
  useGetCommunitiesQuery,
  useGetCommunityDetailQuery,
  useDeleteCommunityMutation,
  useGetSupportTicketsQuery,
  useGetSupportDetailQuery,
  useReplySupportTicketMutation,
  useGetPagesQuery,
  useGetPageQuery,
  useUpdatePageMutation,
  useUpdatePageContentMutation,
} = dashboardApi;