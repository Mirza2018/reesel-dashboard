import { baseApi } from "../../services/API";

const communityApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    // List communities
    getCommunities: builder.query({
      query: (params) => ({
        url: "community/",
        method: "GET",
        params,
      }),
      providesTags: ["Community"],
    }),

    // Create community
    createCommunity: builder.mutation({
      query: (data) => ({
        url: "community/",
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["Community"],
    }),

    // Community detail
    getCommunity: builder.query({
      query: (id) => `community/${id}/`,
      providesTags: (result, error, id) => [{ type: "Community", id }],
    }),

    // Update community
    updateCommunity: builder.mutation({
      query: ({ id, data }) => ({
        url: `community/${id}/`,
        method: "PUT",
        body: data,
      }),
      invalidatesTags: (result, error, { id }) => [{ type: "Community", id }],
    }),

    // Delete community
    deleteCommunity: builder.mutation({
      query: (id) => ({
        url: `community/${id}/`,
        method: "DELETE",
      }),
      invalidatesTags: ["Community"],
    }),

    // Join community
    joinCommunity: builder.mutation({
      query: (id) => ({
        url: `community/${id}/join/`,
        method: "POST",
      }),
      invalidatesTags: ["Community"],
    }),

    // Leave community
    leaveCommunity: builder.mutation({
      query: (id) => ({
        url: `community/${id}/leave/`,
        method: "POST",
      }),
      invalidatesTags: ["Community"],
    }),

    // Join by code
    joinByCode: builder.mutation({
      query: (data) => ({
        url: "community/join_by_code/",
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["Community"],
    }),

    // Reset invite link
    resetInviteLink: builder.mutation({
      query: (id) => ({
        url: `community/${id}/reset_invite_link/`,
        method: "POST",
      }),
      invalidatesTags: (result, error, id) => [{ type: "Community", id }],
    }),

    // Join requests
    getJoinRequests: builder.query({
      query: (id) => `community/${id}/join_requests/`,
      providesTags: ["JoinRequests"],
    }),

    // Process join request
    processJoinRequest: builder.mutation({
      query: ({ id, data }) => ({
        url: `community/${id}/process_request/`,
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["JoinRequests", "Community"],
    }),

    // Members
    getMembers: builder.query({
      query: ({ id, params }) => ({
        url: `community/${id}/members/`,
        method: "GET",
        params,
      }),
      providesTags: ["Members"],
    }),

    // Add member
    addMember: builder.mutation({
      query: ({ id, data }) => ({
        url: `community/${id}/add_member/`,
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["Members"],
    }),

    // Change role
    changeRole: builder.mutation({
      query: ({ id, data }) => ({
        url: `community/${id}/change-role/`,
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["Members"],
    }),

    // Messages
    getMessages: builder.query({
      query: ({ id, params }) => ({
        url: `community/${id}/messages/`,
        method: "GET",
        params,
      }),
      providesTags: ["Messages"],
    }),

    // Upload media
    uploadMedia: builder.mutation({
      query: ({ id, data }) => ({
        url: `community/${id}/upload-media/`,
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["Messages"],
    }),

    // Toggle mute
    toggleMute: builder.mutation({
      query: (id) => ({
        url: `community/${id}/toggle_mute/`,
        method: "POST",
      }),
      invalidatesTags: ["Community"],
    }),
  }),
});

export const {
  useGetCommunitiesQuery,
  useCreateCommunityMutation,
  useGetCommunityQuery,
  useUpdateCommunityMutation,
  useDeleteCommunityMutation,
  useJoinCommunityMutation,
  useLeaveCommunityMutation,
  useJoinByCodeMutation,
  useResetInviteLinkMutation,
  useGetJoinRequestsQuery,
  useProcessJoinRequestMutation,
  useGetMembersQuery,
  useAddMemberMutation,
  useChangeRoleMutation,
  useGetMessagesQuery,
  useUploadMediaMutation,
  useToggleMuteMutation,
} = communityApi;