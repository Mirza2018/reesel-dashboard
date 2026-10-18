import { useState, useRef } from 'react';
import {
  Image as ImageIcon,
  Trash2,
  Pencil,
  Eye,
  EyeOff,
  Loader2,
  X,
  AlertCircle,
} from 'lucide-react';
import Layout from '../layouts/Layout';
import {
  useGetProfileQuery,
  useUpdateProfileMutation,
  usePasswordChangeMutation,
} from '../redux/features/auth/authApi';
import {
  useGetPageQuery,
  useUpdatePageContentMutation,
} from '../redux/features/dashboard/dashboardApi';
import { getImageUrl } from '../config/env';
import { toast } from 'sonner';

export default function Settings() {
  // Navigation tabs: 'account_info' | 'change_password' | 'page_settings'
  const [activeTab, setActiveTab] = useState('account_info');

  // Profile data from API (/auth/profile)
  const {
    data: profileData,
    isLoading: isProfileLoading,
    refetch: refetchProfile,
  } = useGetProfileQuery();
  const [updateProfile, { isLoading: isUpdatingProfile }] =
    useUpdateProfileMutation();

  const profile = profileData?.data || profileData || {};

  // File input ref for photo change
  const fileInputRef = useRef(null);

  // Change Name Modal state
  const [isNameModalOpen, setIsNameModalOpen] = useState(false);
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [username, setUsername] = useState('');

  // Change Email Modal state
  const [isEmailModalOpen, setIsEmailModalOpen] = useState(false);
  const [emailInput, setEmailInput] = useState('');

  // Synchronize name and username inputs when opening name modal
  const openNameModal = () => {
    setFirstName(profile.first_name || '');
    setLastName(profile.last_name || '');
    setUsername(profile.username || '');
    setIsNameModalOpen(true);
  };

  const openEmailModal = () => {
    setEmailInput(profile.email || '');
    setIsEmailModalOpen(true);
  };

  // Change Password Form state
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showCurrentPass, setShowCurrentPass] = useState(false);
  const [showNewPass, setShowNewPass] = useState(false);
  const [showConfirmPass, setShowConfirmPass] = useState(false);
  const [passwordGeneralError, setPasswordGeneralError] = useState('');
  const [passwordFieldErrors, setPasswordFieldErrors] = useState({});
  const [passwordChange, { isLoading: isChangingPassword }] =
    usePasswordChangeMutation();

  // Page Settings (CMS) state
  const [activePageSlug, setActivePageSlug] = useState('privacy_policy');
  const [editContent, setEditContent] = useState('');
  const [isEditingCms, setIsEditingCms] = useState(false);
  const { data: pageDataResponse, isLoading: isPageLoading } =
    useGetPageQuery(activePageSlug);
  const [updatePageContent, { isLoading: isSavingPage }] =
    useUpdatePageContentMutation();

  const cmsPageData = pageDataResponse?.data || pageDataResponse || {};
  const slugMap = {
    privacy_policy: 'Privacy Policy',
    terms_conditions: 'Terms & Conditions',
    about_us: 'About Us',
  };

  // Handle Photo Upload via form-data
  const handlePhotoSelect = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const formData = new FormData();
    formData.append('profile_picture', file);
    formData.append('first_name', profile.first_name || '');
    formData.append('last_name', profile.last_name || '');
    formData.append('username', profile.username || '');

    try {
      const res = await updateProfile(formData).unwrap();
      toast.success(res?.message || 'Profile updated successfully.');
      refetchProfile();
    } catch (err) {
      toast.error(err?.data?.message || 'Failed to update profile photo');
    } finally {
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  // Handle Photo Removal via form-data
  const handleRemovePhoto = async () => {
    const formData = new FormData();
    formData.append('profile_picture', '');
    formData.append('first_name', profile.first_name || '');
    formData.append('last_name', profile.last_name || '');
    formData.append('username', profile.username || '');

    try {
      const res = await updateProfile(formData).unwrap();
      toast.success(res?.message || 'Profile photo removed');
      refetchProfile();
    } catch (err) {
      toast.error(err?.data?.message || 'Failed to remove profile photo');
    }
  };

  // Handle Update Name via form-data
  const handleSaveName = async (e) => {
    e?.preventDefault();
    if (!firstName.trim() && !lastName.trim()) {
      toast.error('Please provide a name');
      return;
    }

    const formData = new FormData();
    formData.append('first_name', firstName.trim());
    formData.append('last_name', lastName.trim());
    formData.append('username', username.trim() || profile.username || '');

    try {
      const res = await updateProfile(formData).unwrap();
      toast.success(res?.message || 'Profile updated successfully.');
      setIsNameModalOpen(false);
      refetchProfile();
    } catch (err) {
      toast.error(err?.data?.message || 'Failed to update name');
    }
  };

  // Handle Update Email
  const handleSaveEmail = async (e) => {
    e?.preventDefault();
    if (!emailInput.trim()) {
      toast.error('Email cannot be empty');
      return;
    }

    const formData = new FormData();
    formData.append('email', emailInput.trim());
    formData.append('first_name', profile.first_name || '');
    formData.append('last_name', profile.last_name || '');
    formData.append('username', profile.username || '');

    try {
      const res = await updateProfile(formData).unwrap();
      toast.success(res?.message || 'Email updated successfully.');
      setIsEmailModalOpen(false);
      refetchProfile();
    } catch (err) {
      toast.error(err?.data?.message || 'Failed to update email');
    }
  };

  // Handle Change Password
  const handleSubmitPassword = async (e) => {
    e?.preventDefault();
    setPasswordGeneralError('');
    const fieldErrs = {};

    if (!currentPassword) {
      fieldErrs.old_password = 'Enter current password';
    }
    if (!newPassword) {
      fieldErrs.new_password = 'Enter new password';
    } else if (newPassword.length < 6) {
      fieldErrs.new_password = 'New password must be at least 6 characters';
    }
    if (!confirmPassword) {
      fieldErrs.confirm_new_password = 'Confirm your new password';
    } else if (newPassword && confirmPassword && newPassword !== confirmPassword) {
      fieldErrs.confirm_new_password = 'Passwords do not match';
    }

    if (Object.keys(fieldErrs).length > 0) {
      setPasswordFieldErrors(fieldErrs);
      toast.error('Please fix the errors in the form');
      return;
    }

    try {
      const res = await passwordChange({
        old_password: currentPassword,
        new_password: newPassword,
        confirm_new_password: confirmPassword,
      }).unwrap();

      toast.success(res?.message || 'Password changed successfully.');
      setCurrentPassword('');
      setNewPassword('');
      setConfirmPassword('');
      setPasswordFieldErrors({});
      setPasswordGeneralError('');
    } catch (err) {
      const errors = err?.data?.errors;
      const fieldErrors = {};

      if (errors && typeof errors === 'object' && !Array.isArray(errors)) {
        if (errors.old_password) {
          fieldErrors.old_password = Array.isArray(errors.old_password)
            ? errors.old_password.join(' ')
            : String(errors.old_password);
        }
        if (errors.new_password) {
          fieldErrors.new_password = Array.isArray(errors.new_password)
            ? errors.new_password.join(' ')
            : String(errors.new_password);
        }
        if (errors.confirm_new_password || errors.confirm_password) {
          const cErr = errors.confirm_new_password || errors.confirm_password;
          fieldErrors.confirm_new_password = Array.isArray(cErr)
            ? cErr.join(' ')
            : String(cErr);
        }
      }

      const generalMsg =
        err?.data?.message ||
        (typeof errors === 'string' ? errors : null) ||
        (!Object.keys(fieldErrors).length
          ? 'Failed to change password. Please verify your current password.'
          : '');

      setPasswordFieldErrors(fieldErrors);
      setPasswordGeneralError(generalMsg);
      if (generalMsg) toast.error(generalMsg);
    }
  };

  // Display Name & Email from /auth/profile response
  const fullName = `${profile.first_name || ''} ${profile.last_name || ''}`.trim();
  const displayName = fullName || profile.username || 'Admin';
  const displayEmail = profile.email || 'admin@gmail.com';
  const displayPhoto =
    profile.profile_picture || profile.photo || profile.avatar;

  return (
    <Layout>
      <div className="w-full text-white space-y-6">
        {/* Main Title */}
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-white mb-1">
            Settings
          </h1>
        </div>

        {/* Settings Container: Left Sidebar Tabs + Right Content Area */}
        <div className="flex flex-col lg:flex-row gap-6 items-start">
          {/* Left Vertical Tabs Card */}
          <div className="w-full lg:w-72 bg-[#16171d] border border-[#22242b] rounded-2xl p-4 flex flex-col gap-2 shrink-0 shadow-lg">
            <button
              onClick={() => setActiveTab('account_info')}
              className={`w-full px-5 py-3 rounded-xl text-sm font-semibold text-left transition cursor-pointer ${
                activeTab === 'account_info'
                  ? 'bg-white text-black shadow-sm'
                  : 'text-[#8e92a4] hover:text-white hover:bg-[#1f2029]'
              }`}
            >
              Account Info
            </button>

            <button
              onClick={() => setActiveTab('change_password')}
              className={`w-full px-5 py-3 rounded-xl text-sm font-semibold text-left transition cursor-pointer ${
                activeTab === 'change_password'
                  ? 'bg-white text-black shadow-sm'
                  : 'text-[#8e92a4] hover:text-white hover:bg-[#1f2029]'
              }`}
            >
              Change Password
            </button>

            <button
              onClick={() => setActiveTab('page_settings')}
              className={`w-full px-5 py-3 rounded-xl text-sm font-semibold text-left transition cursor-pointer ${
                activeTab === 'page_settings'
                  ? 'bg-white text-black shadow-sm'
                  : 'text-[#8e92a4] hover:text-white hover:bg-[#1f2029]'
              }`}
            >
              Page Settings
            </button>
          </div>

          {/* Right Content Area */}
          <div className="flex-1 w-full min-w-0">
            {/* 1. Account Info Tab */}
            {activeTab === 'account_info' && (
              <div className="space-y-4 animate-in fade-in duration-150">
                <div className="pb-3 border-b border-[#22242b]">
                  <h2 className="text-lg font-bold text-white">Account Info</h2>
                </div>

                <div className="border border-[#22242b] bg-[#121316] rounded-2xl p-6 md:p-8 shadow-xl">
                  {/* Avatar Section */}
                  <div className="mb-6">
                    <div className="relative w-28 h-28 md:w-32 md:h-32 rounded-full overflow-hidden border-2 border-[#2e313d] bg-[#1a1c24] mb-4">
                      {displayPhoto ? (
                        <img
                          src={getImageUrl(displayPhoto)}
                          alt={displayName}
                          className="w-full h-full object-cover"
                          onError={(e) => {
                            e.target.style.display = 'none';
                            e.target.nextSibling.style.display = 'flex';
                          }}
                        />
                      ) : null}
                      <div
                        className={`w-full h-full items-center justify-center text-3xl font-bold text-[#8e92a4] bg-gradient-to-br from-[#1b1c24] to-[#252834] ${
                          displayPhoto ? 'hidden' : 'flex'
                        }`}
                      >
                        {displayName.charAt(0).toUpperCase()}
                      </div>
                    </div>

                    {/* Photo Actions Row */}
                    <div className="flex items-center gap-3">
                      <input
                        type="file"
                        ref={fileInputRef}
                        onChange={handlePhotoSelect}
                        accept="image/*"
                        className="hidden"
                      />
                      <button
                        type="button"
                        onClick={() => fileInputRef.current?.click()}
                        disabled={isUpdatingProfile}
                        className="px-4 py-2.5 bg-[#1a1c24] border border-[#2e313d] hover:border-gray-500 rounded-xl text-xs font-medium text-white flex items-center gap-2 cursor-pointer transition disabled:opacity-50"
                      >
                        {isUpdatingProfile ? (
                          <Loader2 size={15} className="animate-spin" />
                        ) : (
                          <ImageIcon size={15} className="text-[#8e92a4]" />
                        )}
                        <span>Change Profile Photo</span>
                      </button>

                      <button
                        type="button"
                        onClick={handleRemovePhoto}
                        disabled={isUpdatingProfile || !displayPhoto}
                        className="w-9 h-9 rounded-xl bg-red-500/10 border border-red-500/20 text-red-500 hover:bg-red-500/20 flex items-center justify-center transition cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed"
                        title="Remove photo"
                        aria-label="Remove photo"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>

                  {/* Info Fields: Full Name & Email Address */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-6">
                    {/* Full Name */}
                    <div>
                      <label className="text-xs text-[#8e92a4] font-medium mb-2 block">
                        Full Name
                      </label>
                      <div className="bg-[#16171d] border border-[#252732] rounded-xl px-4 py-3 flex items-center justify-between text-sm text-white">
                        <span className="truncate pr-2 font-medium">
                          {isProfileLoading ? 'Loading...' : displayName}
                        </span>
                        <button
                          type="button"
                          onClick={openNameModal}
                          className="p-1 rounded text-[#8e92a4] hover:text-white transition cursor-pointer"
                          title="Change Name"
                          aria-label="Change Name"
                        >
                          <Pencil size={15} />
                        </button>
                      </div>
                    </div>

                    {/* Email Address */}
                    <div>
                      <label className="text-xs text-[#8e92a4] font-medium mb-2 block">
                        Email Address
                      </label>
                      <div className="bg-[#16171d] border border-[#252732] rounded-xl px-4 py-3 flex items-center justify-between text-sm text-white">
                        <span className="truncate pr-2 font-medium">
                          {isProfileLoading ? 'Loading...' : displayEmail}
                        </span>
                        <button
                          type="button"
                          onClick={openEmailModal}
                          className="p-1 rounded text-[#8e92a4] hover:text-white transition cursor-pointer"
                          title="Edit Email Address"
                          aria-label="Edit Email Address"
                        >
                          <Pencil size={15} />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* 2. Change Password Tab */}
            {activeTab === 'change_password' && (
              <div className="space-y-4 animate-in fade-in duration-150">
                <div className="pb-3 border-b border-[#22242b]">
                  <h2 className="text-lg font-bold text-white">
                    Change Password
                  </h2>
                </div>

                <div className="max-w-2xl py-2">
                  <form onSubmit={handleSubmitPassword} className="space-y-5">
                    {/* General Error Banner */}
                    {passwordGeneralError && (
                      <div className="p-3.5 bg-red-500/10 border border-red-500/20 rounded-xl flex items-start gap-2.5 text-red-400 text-xs animate-in fade-in duration-150">
                        <AlertCircle size={16} className="shrink-0 mt-0.5" />
                        <span className="leading-relaxed">{passwordGeneralError}</span>
                      </div>
                    )}

                    {/* Current Password */}
                    <div>
                      <label className="text-xs text-[#8e92a4] font-medium mb-2 block">
                        Current Password
                      </label>
                      <div className="relative">
                        <input
                          type={showCurrentPass ? 'text' : 'password'}
                          value={currentPassword}
                          onChange={(e) => {
                            setCurrentPassword(e.target.value);
                            if (passwordFieldErrors.old_password) {
                              setPasswordFieldErrors((prev) => ({
                                ...prev,
                                old_password: null,
                              }));
                            }
                            if (passwordGeneralError) setPasswordGeneralError('');
                          }}
                          placeholder="Enter current password"
                          className={`w-full bg-[#121316] border ${
                            passwordFieldErrors.old_password
                              ? 'border-red-500/60 focus:border-red-500'
                              : 'border-[#2e313d] focus:border-gray-400'
                          } rounded-xl px-4 py-3 pr-11 text-sm text-white placeholder-[#686b77] focus:outline-none transition`}
                        />
                        <button
                          type="button"
                          onClick={() => setShowCurrentPass(!showCurrentPass)}
                          className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#8e92a4] hover:text-white transition cursor-pointer"
                          aria-label={
                            showCurrentPass ? 'Hide password' : 'Show password'
                          }
                        >
                          {showCurrentPass ? (
                            <EyeOff size={16} />
                          ) : (
                            <Eye size={16} />
                          )}
                        </button>
                      </div>
                      {passwordFieldErrors.old_password && (
                        <p className="mt-1.5 text-xs text-red-400 flex items-center gap-1.5">
                          <AlertCircle size={13} />
                          <span>{passwordFieldErrors.old_password}</span>
                        </p>
                      )}
                    </div>

                    {/* New Password */}
                    <div>
                      <label className="text-xs text-[#8e92a4] font-medium mb-2 block">
                        New Password
                      </label>
                      <div className="relative">
                        <input
                          type={showNewPass ? 'text' : 'password'}
                          value={newPassword}
                          onChange={(e) => {
                            setNewPassword(e.target.value);
                            if (passwordFieldErrors.new_password) {
                              setPasswordFieldErrors((prev) => ({
                                ...prev,
                                new_password: null,
                              }));
                            }
                            if (passwordGeneralError) setPasswordGeneralError('');
                          }}
                          placeholder="Enter new password"
                          className={`w-full bg-[#121316] border ${
                            passwordFieldErrors.new_password
                              ? 'border-red-500/60 focus:border-red-500'
                              : 'border-[#2e313d] focus:border-gray-400'
                          } rounded-xl px-4 py-3 pr-11 text-sm text-white placeholder-[#686b77] focus:outline-none transition`}
                        />
                        <button
                          type="button"
                          onClick={() => setShowNewPass(!showNewPass)}
                          className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#8e92a4] hover:text-white transition cursor-pointer"
                          aria-label={
                            showNewPass ? 'Hide password' : 'Show password'
                          }
                        >
                          {showNewPass ? (
                            <EyeOff size={16} />
                          ) : (
                            <Eye size={16} />
                          )}
                        </button>
                      </div>
                      {passwordFieldErrors.new_password && (
                        <p className="mt-1.5 text-xs text-red-400 flex items-center gap-1.5">
                          <AlertCircle size={13} />
                          <span>{passwordFieldErrors.new_password}</span>
                        </p>
                      )}
                    </div>

                    {/* Confirm New Password */}
                    <div>
                      <label className="text-xs text-[#8e92a4] font-medium mb-2 block">
                        Confirm New Password
                      </label>
                      <div className="relative">
                        <input
                          type={showConfirmPass ? 'text' : 'password'}
                          value={confirmPassword}
                          onChange={(e) => {
                            setConfirmPassword(e.target.value);
                            if (passwordFieldErrors.confirm_new_password) {
                              setPasswordFieldErrors((prev) => ({
                                ...prev,
                                confirm_new_password: null,
                              }));
                            }
                            if (passwordGeneralError) setPasswordGeneralError('');
                          }}
                          placeholder="Re-type new password"
                          className={`w-full bg-[#121316] border ${
                            passwordFieldErrors.confirm_new_password
                              ? 'border-red-500/60 focus:border-red-500'
                              : 'border-[#2e313d] focus:border-gray-400'
                          } rounded-xl px-4 py-3 pr-11 text-sm text-white placeholder-[#686b77] focus:outline-none transition`}
                        />
                        <button
                          type="button"
                          onClick={() => setShowConfirmPass(!showConfirmPass)}
                          className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#8e92a4] hover:text-white transition cursor-pointer"
                          aria-label={
                            showConfirmPass
                              ? 'Hide password'
                              : 'Show password'
                          }
                        >
                          {showConfirmPass ? (
                            <EyeOff size={16} />
                          ) : (
                            <Eye size={16} />
                          )}
                        </button>
                      </div>
                      {passwordFieldErrors.confirm_new_password && (
                        <p className="mt-1.5 text-xs text-red-400 flex items-center gap-1.5">
                          <AlertCircle size={13} />
                          <span>{passwordFieldErrors.confirm_new_password}</span>
                        </p>
                      )}
                    </div>

                    {/* Set New Password Button */}
                    <div className="pt-4">
                      <button
                        type="submit"
                        disabled={isChangingPassword}
                        className="w-full max-w-md mx-auto block py-3.5 px-8 bg-white text-black font-semibold rounded-full text-sm hover:bg-gray-200 transition cursor-pointer shadow-lg disabled:opacity-50 text-center"
                      >
                        {isChangingPassword ? (
                          <span className="flex items-center justify-center gap-2">
                            <Loader2 size={16} className="animate-spin" />
                            <span>Updating Password...</span>
                          </span>
                        ) : (
                          'Set New Password'
                        )}
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            )}

            {/* 3. Page Settings (CMS) Tab */}
            {activeTab === 'page_settings' && (
              <div className="space-y-4 animate-in fade-in duration-150">
                <div className="pb-3 border-b border-[#22242b]">
                  <h2 className="text-lg font-bold text-white">Page Settings</h2>
                </div>

                {/* Sub-tabs for CMS Pages */}
                <div className="flex gap-4 border-b border-[#22242b] pb-2">
                  {Object.entries(slugMap).map(([slug, label]) => (
                    <button
                      key={slug}
                      onClick={() => {
                        setActivePageSlug(slug);
                        setIsEditingCms(false);
                      }}
                      className={`pb-2 text-xs font-medium transition cursor-pointer ${
                        activePageSlug === slug
                          ? 'text-white border-b-2 border-white'
                          : 'text-[#8e92a4] hover:text-gray-300'
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>

                <div className="border border-[#22242b] bg-[#121316] rounded-2xl p-6 shadow-xl">
                  {isPageLoading ? (
                    <div className="py-12 flex items-center justify-center text-[#8e92a4] gap-2">
                      <Loader2 size={18} className="animate-spin" />
                      <span>Loading page content...</span>
                    </div>
                  ) : isEditingCms ? (
                    <div className="space-y-4">
                      <textarea
                        value={editContent}
                        onChange={(e) => setEditContent(e.target.value)}
                        className="w-full bg-[#16171d] border border-[#2e313d] rounded-xl p-4 text-gray-200 text-sm leading-relaxed min-h-80 focus:outline-none focus:border-gray-500 transition"
                      />
                      <div className="flex items-center gap-3">
                        <button
                          type="button"
                          onClick={async () => {
                            try {
                              await updatePageContent({
                                slug: activePageSlug,
                                content: editContent,
                              }).unwrap();
                              toast.success('Page updated successfully');
                              setIsEditingCms(false);
                            } catch {
                              toast.error('Failed to update page');
                            }
                          }}
                          disabled={isSavingPage}
                          className="px-5 py-2.5 bg-white text-black font-semibold text-xs rounded-xl hover:bg-gray-200 transition disabled:opacity-50 cursor-pointer"
                        >
                          {isSavingPage ? 'Saving...' : 'Save Changes'}
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setIsEditingCms(false);
                            setEditContent('');
                          }}
                          className="px-5 py-2.5 bg-[#1a1c24] border border-[#2e313d] text-[#cfd3dc] hover:text-white text-xs rounded-xl transition cursor-pointer"
                        >
                          Cancel
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <p className="text-[#8e92a4] text-xs">
                          Last Updated:{' '}
                          <span className="text-[#cfd3dc]">
                            {cmsPageData.updated_at
                              ? new Date(
                                  cmsPageData.updated_at
                                ).toLocaleDateString()
                              : 'N/A'}
                          </span>
                        </p>
                        <button
                          type="button"
                          onClick={() => {
                            setEditContent(cmsPageData.content || '');
                            setIsEditingCms(true);
                          }}
                          className="px-4 py-1.5 bg-[#1a1c24] border border-[#2e313d] hover:border-gray-500 text-white text-xs rounded-xl transition cursor-pointer"
                        >
                          Edit Content
                        </button>
                      </div>
                      <div className="text-[#cfd3dc] text-sm leading-relaxed whitespace-pre-wrap min-h-60 bg-[#16171d] border border-[#22242b] rounded-xl p-4">
                        {cmsPageData.content || 'No content available.'}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Change Name Modal (Image 2) */}
      {isNameModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm animate-in fade-in duration-200"
          onClick={(e) => {
            if (e.target === e.currentTarget && !isUpdatingProfile) {
              setIsNameModalOpen(false);
            }
          }}
          role="dialog"
          aria-modal="true"
        >
          <div className="relative w-full max-w-lg bg-[#16171d] border border-[#2e313d] rounded-2xl p-6 md:p-8 text-white shadow-2xl animate-in zoom-in-95 duration-200">
            {/* Header */}
            <div className="flex items-center justify-between pb-4 border-b border-[#22242b]">
              <h3 className="text-lg font-bold text-white">Change Name</h3>
              <button
                type="button"
                onClick={() => setIsNameModalOpen(false)}
                disabled={isUpdatingProfile}
                className="p-1 rounded-lg text-[#8e92a4] hover:text-white transition cursor-pointer"
                aria-label="Close"
              >
                <X size={18} />
              </button>
            </div>

            {/* Form */}
            <form onSubmit={handleSaveName} className="mt-5 space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* First Name */}
                <div>
                  <label className="text-xs text-[#8e92a4] font-medium mb-1.5 block">
                    First Name
                  </label>
                  <input
                    type="text"
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    placeholder="Write your first name"
                    className="w-full bg-[#121316] border border-[#2e313d] rounded-xl px-4 py-2.5 text-sm text-white placeholder-[#686b77] focus:outline-none focus:border-gray-400 transition"
                  />
                </div>

                {/* Last Name */}
                <div>
                  <label className="text-xs text-[#8e92a4] font-medium mb-1.5 block">
                    Last Name
                  </label>
                  <input
                    type="text"
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    placeholder="Write your last name"
                    className="w-full bg-[#121316] border border-[#2e313d] rounded-xl px-4 py-2.5 text-sm text-white placeholder-[#686b77] focus:outline-none focus:border-gray-400 transition"
                  />
                </div>
              </div>

              {/* Username */}
              <div>
                <label className="text-xs text-[#8e92a4] font-medium mb-1.5 block">
                  Username
                </label>
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="Write your username"
                  className="w-full bg-[#121316] border border-[#2e313d] rounded-xl px-4 py-2.5 text-sm text-white placeholder-[#686b77] focus:outline-none focus:border-gray-400 transition"
                />
              </div>

              {/* Action Buttons Centered (Image 2) */}
              <div className="flex items-center justify-center gap-4 pt-2">
                <button
                  type="button"
                  onClick={() => setIsNameModalOpen(false)}
                  disabled={isUpdatingProfile}
                  className="px-8 py-2 rounded-full border border-red-500/40 text-red-400 hover:bg-red-500/10 text-sm font-medium transition cursor-pointer disabled:opacity-40"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isUpdatingProfile}
                  className="px-8 py-2 rounded-full bg-white text-black hover:bg-gray-200 text-sm font-semibold transition cursor-pointer shadow-lg disabled:opacity-50"
                >
                  {isUpdatingProfile ? (
                    <span className="flex items-center gap-2">
                      <Loader2 size={14} className="animate-spin" />
                      <span>Updating...</span>
                    </span>
                  ) : (
                    'Update Name'
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Change Email Modal */}
      {isEmailModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm animate-in fade-in duration-200"
          onClick={(e) => {
            if (e.target === e.currentTarget && !isUpdatingProfile) {
              setIsEmailModalOpen(false);
            }
          }}
          role="dialog"
          aria-modal="true"
        >
          <div className="relative w-full max-w-md bg-[#16171d] border border-[#2e313d] rounded-2xl p-6 text-white shadow-2xl animate-in zoom-in-95 duration-200">
            {/* Header */}
            <div className="flex items-center justify-between pb-4 border-b border-[#22242b]">
              <h3 className="text-lg font-bold text-white">Edit Email Address</h3>
              <button
                type="button"
                onClick={() => setIsEmailModalOpen(false)}
                disabled={isUpdatingProfile}
                className="p-1 rounded-lg text-[#8e92a4] hover:text-white transition cursor-pointer"
                aria-label="Close"
              >
                <X size={18} />
              </button>
            </div>

            {/* Form */}
            <form onSubmit={handleSaveEmail} className="mt-5 space-y-5">
              <div>
                <label className="text-xs text-[#8e92a4] font-medium mb-1.5 block">
                  Email Address
                </label>
                <input
                  type="email"
                  value={emailInput}
                  onChange={(e) => setEmailInput(e.target.value)}
                  placeholder="Enter email address"
                  className="w-full bg-[#121316] border border-[#2e313d] rounded-xl px-4 py-2.5 text-sm text-white placeholder-[#686b77] focus:outline-none focus:border-gray-400 transition"
                />
              </div>

              {/* Action Buttons Centered */}
              <div className="flex items-center justify-center gap-4 pt-2">
                <button
                  type="button"
                  onClick={() => setIsEmailModalOpen(false)}
                  disabled={isUpdatingProfile}
                  className="px-7 py-2 rounded-full border border-red-500/40 text-red-400 hover:bg-red-500/10 text-sm font-medium transition cursor-pointer disabled:opacity-40"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isUpdatingProfile}
                  className="px-7 py-2 rounded-full bg-white text-black hover:bg-gray-200 text-sm font-semibold transition cursor-pointer shadow-lg disabled:opacity-50"
                >
                  {isUpdatingProfile ? (
                    <span className="flex items-center gap-2">
                      <Loader2 size={14} className="animate-spin" />
                      <span>Updating...</span>
                    </span>
                  ) : (
                    'Update Email'
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </Layout>
  );
}
