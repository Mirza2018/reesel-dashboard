import { useState, useRef } from "react";
import { useNavigate } from 'react-router-dom';
import AuthLayout from "./AuthLayout";
import { Button, BackButton } from "./ui";
import { toast } from 'sonner';

export default function VerifyOTP() {
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const inputs = useRef([]);
  const navigate = useNavigate();
  const email = localStorage.getItem('resetIdentifier') || "user@example.com";

  const handleChange = (i, val) => {
    const v = val.replace(/\D/g, "").slice(-1);
    const next = [...otp];
    next[i] = v;
    setOtp(next);
    if (v && i < 5) inputs.current[i + 1]?.focus();
  };

  const handleKeyDown = (i, e) => {
    if (e.key === "Backspace" && !otp[i] && i > 0) {
      inputs.current[i - 1]?.focus();
    }
  };

  const handlePaste = (e) => {
    e.preventDefault();
    const pasted = e.clipboardData.getData("text").replace(/\D/g, "").slice(0, 6);
    const next = [...otp];
    pasted.split("").forEach((ch, i) => { next[i] = ch; });
    setOtp(next);
    inputs.current[Math.min(pasted.length, 5)]?.focus();
  };

  const handleVerify = () => {
    const otpCode = otp.join('');
    if (otpCode.length === 6) {
      localStorage.setItem('resetOtp', otpCode);
      navigate('/reset-password');
    } else {
      toast.error('Please enter the 6-digit code');
    }
  };

  return (
    <AuthLayout>
      <div className="au1">
        <BackButton onClick={() => navigate('/forgot-email')} />
      </div>
      <div className="au2">
        <h1 className="text-[26px] font-semibold text-[#f5f5f5] tracking-tight mb-1">
          Verify Your Account
        </h1>
        <p className="text-sm text-[#666668] mb-1">
          Enter the verification code we sent to your email
        </p>
        <p className="text-sm font-semibold text-[#f5f5f5] mb-8">{email}</p>
      </div>

      <div className="flex flex-col gap-6">
        <div className="au3 flex gap-2.5">
          {otp.map((digit, i) => (
            <input
              key={i}
              ref={(el) => (inputs.current[i] = el)}
              type="text"
              inputMode="numeric"
              maxLength={1}
              value={digit}
              onChange={(e) => handleChange(i, e.target.value)}
              onKeyDown={(e) => handleKeyDown(i, e)}
              onPaste={handlePaste}
              className={`w-12 h-12 text-center text-[#f5f5f5] text-base font-medium rounded-xl border outline-none transition-all duration-150 bg-[#252527] cursor-text
                ${digit
                  ? "border-[#555557] shadow-[0_0_0_2px_rgba(245,245,245,0.1)]"
                  : "border-[#2e2e30] focus:border-[#555557]"
                }`}
            />
          ))}
        </div>

        <div className="au4">
          <Button onClick={handleVerify}>Verify</Button>
        </div>
      </div>
    </AuthLayout>
  );
}