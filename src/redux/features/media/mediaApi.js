import { baseApi } from "@/redux/services/API";

const mediaApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    // Upload general image / avatar / media
    uploadMediaImage: builder.mutation({
      query: (formData) => ({
        url: "upload/image/",
        method: "POST",
        body: formData,
      }),
      invalidatesTags: ["Media"],
    }),

    // Upload general document / attachment
    uploadMediaFile: builder.mutation({
      query: (formData) => ({
        url: "upload/file/",
        method: "POST",
        body: formData,
      }),
      invalidatesTags: ["Media"],
    }),
  }),
  overrideExisting: false,
});

export const { useUploadMediaImageMutation, useUploadMediaFileMutation } = mediaApi;
export default mediaApi;

