import { useNavigate } from 'react-router-dom';
import AuthLayout from "./AuthLayout";
import { PasswordInput, Label, Button, BackButton, FieldGroup } from "./ui";
import { useForm } from "react-hook-form";
import { usePasswordResetConfirmMutation } from "../redux/features/auth/authApi";
import { toast } from "sonner";

export default function ResetPassword() {
  const navigate = useNavigate();
  const [passwordResetConfirm, { isLoading }] = usePasswordResetConfirmMutation();

  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
  } = useForm();

  const onSubmit = async (data) => {
    const identifier = localStorage.getItem('resetIdentifier');
    const otp = localStorage.getItem('resetOtp');

    if (!identifier || !otp) {
      toast.error("Session expired. Please start over.");
      navigate('/forgot-email');
      return;
    }

    try {
      const res = await passwordResetConfirm({
        identifier,
        otp,
        new_password: data.new_password,
        confirm_new_password: data.confirm_new_password,
      });

      if (res?.error) {
        return toast.error(res.error.data?.message || "Reset failed");
      }

      if (res.data?.success) {
        toast.success(res.data.message);
        localStorage.removeItem('resetIdentifier');
        localStorage.removeItem('resetOtp');
        navigate('/signin');
      }
    } catch {
      toast.error("Something went wrong");
    }
  };

  return (
    <AuthLayout>
      <div className="au1">
        <BackButton onClick={() => navigate('/verify-otp')} />
      </div>
      <div className="au2">
        <h1 className="text-[26px] font-semibold text-[#f5f5f5] tracking-tight mb-1">
          Set New Password
        </h1>
        <p className="text-sm text-[#666668] mb-8">Set a strong password to secure your account</p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-5">
        <div className="au3">
          <FieldGroup>
            <Label>New Password</Label>
            <PasswordInput
              placeholder="Enter new password"
              {...register("new_password", { required: "New password is required" })}
            />
            {errors.new_password && (
              <p className="text-red-500 text-xs mt-1">
                {errors.new_password.message}
              </p>
            )}
          </FieldGroup>
        </div>

        <div className="au4">
          <FieldGroup>
            <Label>Confirm New Password</Label>
            <PasswordInput
              placeholder="Re-type new password"
              {...register("confirm_new_password", {
                required: "Confirm password is required",
                validate: (value) => value === watch("new_password") || "Passwords do not match",
              })}
            />
            {errors.confirm_new_password && (
              <p className="text-red-500 text-xs mt-1">
                {errors.confirm_new_password.message}
              </p>
            )}
          </FieldGroup>
        </div>

        <div className="au5 mt-1">
          <Button type="submit" disabled={isLoading}>
            {isLoading ? "Setting..." : "Set New Password"}
          </Button>
        </div>
      </form>
    </AuthLayout>
  );
}