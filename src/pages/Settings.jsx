import { useState } from 'react';
import Layout from '../layouts/Layout';
import { useGetPageQuery, useUpdatePageContentMutation } from '../redux/features/dashboard/dashboardApi';
import { toast } from 'sonner';

export default function PageSettings() {
  const [activeTab, setActiveTab] = useState('privacy_policy');
  const [editContent, setEditContent] = useState('');
  const [isEditing, setIsEditing] = useState(false);

  const { data, isLoading } = useGetPageQuery(activeTab);
  const [updateContent, { isLoading: isSaving }] = useUpdatePageContentMutation();

  const pageData = data?.data || {};
  const slugMap = {
    privacy_policy: 'Privacy Policy',
    terms_conditions: 'Terms & Conditions',
    about_us: 'About Us',
  };

  const handleStartEdit = () => {
    setEditContent(pageData.content || '');
    setIsEditing(true);
  };

  const handleSave = async () => {
    try {
      await updateContent({
        slug: activeTab,
        content: editContent,
      });
      toast.success('Page updated successfully');
      setIsEditing(false);
    } catch {
      toast.error('Failed to update page');
    }
  };

  const handleCancel = () => {
    setIsEditing(false);
    setEditContent('');
  };

  return (
    <Layout>
      <div className="w-full">
        {/* Header */}
        <h1 className="text-white text-2xl font-semibold mb-8">Page Settings</h1>

        {/* Tabs */}
        <div className="flex gap-6 mb-8 border-b border-gray-800">
          {Object.entries(slugMap).map(([slug, label]) => (
            <button
              key={slug}
              onClick={() => {
                setActiveTab(slug);
                setIsEditing(false);
              }}
              className={`pb-4 text-sm font-medium transition ${
                activeTab === slug
                  ? 'text-white border-b-2 border-white'
                  : 'text-gray-500 hover:text-gray-400'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        {isLoading ? (
          <div className="text-center py-8">
            <p className="text-gray-400">Loading...</p>
          </div>
        ) : isEditing ? (
          <>
            {/* Editor Toolbar */}
            <div className="bg-gray-900 border border-gray-800 rounded-lg p-4 mb-6 flex items-center gap-2 flex-wrap">
              {/* Text Dropdown */}
              <button className="p-2 hover:bg-black rounded transition text-gray-400 hover:text-white flex items-center gap-1 text-xs">
                <span>⊟</span>
                <span>Inter</span>
                <span>▼</span>
              </button>

              {/* Size Dropdown */}
              <button className="p-2 hover:bg-black rounded transition text-gray-400 hover:text-white flex items-center gap-1 text-xs">
                <span>24</span>
                <span>▼</span>
              </button>

              <div className="w-px h-6 bg-gray-700"></div>

              {/* Bold */}
              <button className="p-2 hover:bg-black rounded transition text-gray-400 hover:text-white font-bold text-xs">
                B
              </button>
              {/* Italic */}
              <button className="p-2 hover:bg-black rounded transition text-gray-400 hover:text-white italic text-xs">
                I
              </button>
              {/* Underline */}
              <button className="p-2 hover:bg-black rounded transition text-gray-400 hover:text-white underline text-xs">
                U
              </button>

              <div className="w-px h-6 bg-gray-700"></div>

              {/* More options */}
              <button className="p-2 hover:bg-black rounded transition text-gray-400 hover:text-white flex items-center gap-1 ml-auto">
                <span>⊡</span>
                <span>▼</span>
              </button>
            </div>

            {/* Editor */}
            <textarea
              value={editContent}
              onChange={(e) => setEditContent(e.target.value)}
              className="w-full bg-black border border-gray-800 rounded-lg p-4 text-gray-300 text-sm leading-relaxed min-h-96 focus:border-gray-600"
            />

            {/* Action Buttons */}
            <div className="flex gap-4 mt-8">
              <button
                onClick={handleSave}
                disabled={isSaving}
                className="px-6 py-2 bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white text-sm font-medium rounded-lg transition"
              >
                {isSaving ? 'Saving...' : 'Save Changes'}
              </button>
              <button
                onClick={handleCancel}
                className="px-6 py-2 bg-black hover:bg-gray-700 text-white text-sm font-medium rounded-lg transition"
              >
                Cancel
              </button>
            </div>
          </>
        ) : (
          <>
            {/* Effective Date */}
            <div className="mb-4">
              <p className="text-gray-400 text-xs">
                Last Updated: <span className="text-gray-300">
                  {pageData.updated_at ? new Date(pageData.updated_at).toLocaleDateString() : 'N/A'}
                </span>
              </p>
            </div>

            {/* Content Display */}
            <div className="bg-transparent text-gray-300 text-sm leading-relaxed whitespace-pre-wrap min-h-96 mb-8">
              {pageData.content || 'No content available'}
            </div>

            {/* Action Buttons */}
            <div className="flex gap-4">
              <button
                onClick={handleStartEdit}
                className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-lg transition"
              >
                Edit Page
              </button>
            </div>
          </>
        )}
      </div>
    </Layout>
  );
}
