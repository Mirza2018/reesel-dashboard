import { forwardRef, useState } from 'react';
import { HiEye, HiEyeOff, HiArrowLeft } from 'react-icons/hi';

// Input Component
export const Input = forwardRef(({ className = '', ...props }, ref) => (
  <input
    ref={ref}
    className={`w-full px-4 py-2 rounded-lg border border-gray-700 bg-black text-white placeholder-gray-500 focus:outline-none focus:border-gray-400 focus:ring-1 focus:ring-gray-400 transition ${className}`}
    {...props}
  />
));

Input.displayName = 'Input';

// Password Input Component
export const PasswordInput = forwardRef(({ className = '', ...props }, ref) => {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="relative">
      <input
        ref={ref}
        type={showPassword ? 'text' : 'password'}
        className={`w-full px-4 py-2 rounded-lg border border-gray-700 bg-black text-white placeholder-gray-500 focus:outline-none focus:border-gray-400 focus:ring-1 focus:ring-gray-400 transition ${className}`}
        {...props}
      />
      <button
        type="button"
        onClick={() => setShowPassword(!showPassword)}
        className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-300"
      >
        {showPassword ? <HiEyeOff size={18} /> : <HiEye size={18} />}
      </button>
    </div>
  );
});

PasswordInput.displayName = 'PasswordInput';

// Label Component
export const Label = ({ children, className = '' }) => (
  <label className={`text-sm font-medium text-gray-300 block mb-2 ${className}`}>
    {children}
  </label>
);

// Button Component
export const Button = ({ children, className = '', disabled = false, ...props }) => (
  <button
    disabled={disabled}
    className={`w-full py-2 px-4 rounded-lg font-medium text-white transition ${
      disabled
        ? 'bg-gray-700 cursor-not-allowed opacity-50'
        : 'bg-blue-600 hover:bg-blue-700'
    } ${className}`}
    {...props}
  >
    {children}
  </button>
);

// FieldGroup Component (wrapper for input with label)
export const FieldGroup = ({ children, className = '' }) => (
  <div className={`flex flex-col gap-1 ${className}`}>{children}</div>
);

// BackButton Component
export const BackButton = ({ onClick, className = '' }) => (
  <button
    onClick={onClick}
    className={`flex items-center gap-2 text-gray-400 hover:text-white transition mb-4 ${className}`}
  >
    <HiArrowLeft size={18} />
    <span className="text-sm font-medium">Back</span>
  </button>
);
