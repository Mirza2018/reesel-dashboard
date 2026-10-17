import { useNavigate } from 'react-router-dom';
import AuthLayout from "./AuthLayout";
import { Input, Label, Button, BackButton, FieldGroup } from "./ui";
import { useForm } from "react-hook-form";
import { usePasswordResetRequestMutation } from "../redux/features/auth/authApi";
import { toast } from "sonner";

export default function ForgotEmail() {
  const navigate = useNavigate();
  const [passwordResetRequest, { isLoading }] = usePasswordResetRequestMutation();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = async (data) => {
    try {
      const res = await passwordResetRequest({ identifier: data.identifier });

      if (res?.error) {
        return toast.error(res.error.data?.message || "Request failed");
      }

      if (res.data?.success) {
        toast.success(res.data.message);
        localStorage.setItem('resetIdentifier', data.identifier);
        navigate('/verify-otp');
      }
    } catch {
      toast.error("Something went wrong");
    }
  };

  return (
    <AuthLayout>
      <div className="au1">
        <BackButton onClick={() => navigate('/signin')} />
      </div>
      <div className="au2">
        <h1 className="text-[26px] font-semibold text-[#f5f5f5] tracking-tight mb-1">
          Forgot Your Password?
        </h1>
        <p className="text-sm text-[#666668] mb-8">Input your valid email address to get OTP</p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-5">
        <div className="au3">
          <FieldGroup>
            <Label>Email</Label>
            <Input
              placeholder="Enter valid email address"
              type="email"
              {...register("identifier", { required: "Email is required" })}
            />
            {errors.identifier && (
              <p className="text-red-500 text-xs mt-1">
                {errors.identifier.message}
              </p>
            )}
          </FieldGroup>
        </div>

        <div className="au4 mt-1">
          <Button type="submit" disabled={isLoading}>
            {isLoading ? "Sending..." : "Get OTP"}
          </Button>
        </div>
      </form>
    </AuthLayout>
  );
}