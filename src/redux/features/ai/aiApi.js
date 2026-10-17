import { baseApi } from "../../services/API";

const aiApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    // Conversations
    getConversations: builder.query({
      query: (params) => ({
        url: "ai/conversations/",
        method: "GET",
        params,
      }),
      providesTags: ["Conversations"],
    }),

    // Conversation messages
    getConversationMessages: builder.query({
      query: ({ conversationId, params }) => ({
        url: `ai/conversations/${conversationId}/messages/`,
        method: "GET",
        params,
      }),
      providesTags: ["Messages"],
    }),

    // Delete conversation
    deleteConversation: builder.mutation({
      query: (conversationId) => ({
        url: `ai/conversations/${conversationId}/delete/`,
        method: "DELETE",
      }),
      invalidatesTags: ["Conversations"],
    }),

    // Transcribe audio
    transcribeAudio: builder.mutation({
      query: (data) => ({
        url: "ai/transcribe/",
        method: "POST",
        body: data,
      }),
    }),

    // Upload image
    uploadImage: builder.mutation({
      query: (data) => ({
        url: "ai/upload-image/",
        method: "POST",
        body: data,
      }),
    }),
  }),
});

export const {
  useGetConversationsQuery,
  useGetConversationMessagesQuery,
  useDeleteConversationMutation,
  useTranscribeAudioMutation,
  useUploadImageMutation,
} = aiApi;