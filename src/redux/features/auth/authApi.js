import { baseApi } from "@/redux/services/API";

const authApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    // Signup flow
    signupInitiate: builder.mutation({
      query: (data) => ({
        url: "auth/signup/initiate/",
        method: "POST",
        body: data,
      }),
    }),
    signupVerify: builder.mutation({
      query: (data) => ({
        url: "auth/signup/verify/",
        method: "POST",
        body: data,
      }),
    }),
    signupFinalize: builder.mutation({
      query: (data) => ({
        url: "auth/signup/finalize/",
        method: "POST",
        body: data,
      }),
    }),

    // Login
    login: builder.mutation({
      query: (data) => ({
        url: "auth/login/",
        method: "POST",
        body: data,
      }),
    }),

    // Google login
    googleLogin: builder.mutation({
      query: (data) => ({
        url: "auth/google/",
        method: "POST",
        body: data,
      }),
    }),

    // Logout
    logout: builder.mutation({
      query: (data) => ({
        url: "auth/logout/",
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["Profile"],
    }),

    // Profile
    getProfile: builder.query({
      query: () => ({
        url: "auth/profile/",
        method: "GET",
      }),
      providesTags: ["Profile"],
    }),
    updateProfile: builder.mutation({
      query: (data) => ({
        url: "auth/profile/update/",
        method: "PUT",
        body: data,
      }),
      invalidatesTags: ["Profile"],
    }),

    // Password reset
    passwordResetRequest: builder.mutation({
      query: (data) => ({
        url: "auth/password-reset/request/",
        method: "POST",
        body: data,
      }),
    }),
    passwordResetConfirm: builder.mutation({
      query: (data) => ({
        url: "auth/password-reset/confirm/",
        method: "POST",
        body: data,
      }),
    }),

    // Password change
    passwordChange: builder.mutation({
      query: (data) => ({
        url: "auth/password-change/",
        method: "POST",
        body: data,
      }),
    }),

    // Delete account
    deleteAccount: builder.mutation({
      query: (data) => ({
        url: "auth/delete-account/",
        method: "DELETE",
        body: data,
      }),
    }),

    // OTP utilities
    resendOtp: builder.mutation({
      query: (data) => ({
        url: "auth/resend-otp/",
        method: "POST",
        body: data,
      }),
    }),

    // Change email
    changeEmailInitiate: builder.mutation({
      query: (data) => ({
        url: "auth/change-email/initiate/",
        method: "POST",
        body: data,
      }),
    }),
    changeEmailVerify: builder.mutation({
      query: (data) => ({
        url: "auth/change-email/verify/",
        method: "POST",
        body: data,
      }),
    }),
    changeEmailResend: builder.mutation({
      query: () => ({
        url: "auth/change-email/resend/",
        method: "POST",
      }),
    }),

    // Change phone
    changePhoneInitiate: builder.mutation({
      query: (data) => ({
        url: "auth/change-phone/initiate/",
        method: "POST",
        body: data,
      }),
    }),
    changePhoneVerify: builder.mutation({
      query: (data) => ({
        url: "auth/change-phone/verify/",
        method: "POST",
        body: data,
      }),
    }),
    changePhoneResend: builder.mutation({
      query: () => ({
        url: "auth/change-phone/resend/",
        method: "POST",
      }),
    }),
  }),
});

export const {
  useSignupInitiateMutation,
  useSignupVerifyMutation,
  useSignupFinalizeMutation,
  useLoginMutation,
  useGoogleLoginMutation,
  useLogoutMutation,
  useGetProfileQuery,
  useUpdateProfileMutation,
  usePasswordResetRequestMutation,
  usePasswordResetConfirmMutation,
  usePasswordChangeMutation,
  useDeleteAccountMutation,
  useResendOtpMutation,
  useChangeEmailInitiateMutation,
  useChangeEmailVerifyMutation,
  useChangeEmailResendMutation,
  useChangePhoneInitiateMutation,
  useChangePhoneVerifyMutation,
  useChangePhoneResendMutation,
} = authApi;
