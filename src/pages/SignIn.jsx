/* eslint-disable no-unused-vars */
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import AuthLayout from "./AuthLayout";
import { Input, PasswordInput, Label, Button, FieldGroup } from "./ui";

// NEW IMPORTS (from code 2)
import { useForm } from "react-hook-form";
import { useDispatch } from "react-redux";
import { jwtDecode } from "jwt-decode";
import { toast } from "sonner";

import { useLoginMutation } from "../redux/features/auth/authApi";
import { storToken, storUserData } from "../redux/features/auth/authSlice";

export default function SignIn() {
  const [remember, setRemember] = useState(true);
  const navigate = useNavigate();
  const dispatch = useDispatch();

  // RTK Query
  const [loginUser, { isLoading }] = useLoginMutation();

  // React Hook Form
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  // SUBMIT HANDLER
  const onSubmit = async (data) => {
    try {
      const res = await loginUser(data);

      // Error handling
      if (res?.error) {
        return toast.error(res.error.data?.message || "Login failed");
      }

      // Success handling
      if (res.data?.success) {
        toast.success(res.data.message);

        const accessToken = res.data.data.access;
        const refreshToken = res.data.data.refresh;

        if (remember) {
          localStorage.setItem("accessToken", accessToken);
          localStorage.setItem("refreshToken", refreshToken);
        }

        const decoded = jwtDecode(accessToken);
        const { exp, iat, ...userData } = decoded;

        dispatch(storToken(accessToken));
        dispatch(storUserData(userData));

        navigate("/");
      }
    } catch {
      toast.error("Something went wrong");
    }
  };

  return (
    <AuthLayout>
      <div className="au1">
        <h1 className="text-[26px] font-semibold text-[#f5f5f5] tracking-tight mb-1">
          Sign In
        </h1>
        <p className="text-sm text-[#666668] mb-8">
          Continue with your email address & password
        </p>
      </div>

      {/* FORM START */}
      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-5">
        <div className="au2">
          <FieldGroup>
            <Label>User Name</Label>
            <Input
              placeholder="Enter user name"
              type="text"
              {...register("username", { required: "User name is required" })}
            />
            {errors.username && (
              <p className="text-red-500 text-xs mt-1">
                {errors.username.message}
              </p>
            )}
          </FieldGroup>
        </div>

        <div className="au3">
          <FieldGroup>
            <Label>Password</Label>
            <PasswordInput
              placeholder="Enter password"
              {...register("password", { required: "Password is required" })}
            />
            {errors.password && (
              <p className="text-red-500 text-xs mt-1">
                {errors.password.message}
              </p>
            )}
          </FieldGroup>
        </div>

        <div className="au4 flex items-center justify-between">
          <label className="flex items-center gap-2 cursor-pointer select-none">
            <div
              onClick={() => setRemember(!remember)}
              className={`w-4 h-4 rounded flex items-center justify-center border transition-colors ${
                remember
                  ? "bg-[#f5f5f5] border-[#f5f5f5]"
                  : "bg-transparent border-[#555557]"
              }`}
            >
              {remember && (
                <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
                  <path
                    d="M1 4L3.5 6.5L9 1"
                    stroke="#0d0d0d"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              )}
            </div>
            <span className="text-[13px] text-[#888]">Remember Me</span>
          </label>

          <button
            type="button"
            onClick={() => navigate("/forgot-email")}
            className="text-[13px] font-semibold text-[#f5f5f5]"
          >
            Forgot Password?
          </button>
        </div>

        <div className="au5 mt-1">
          <Button type="submit" disabled={isLoading}>
            {isLoading ? "Signing in..." : "Sign In"}
          </Button>
        </div>
      </form>
      {/* FORM END */}
    </AuthLayout>
  );
}
