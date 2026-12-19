import { Sparkles } from 'lucide-react';
import ImageUpload from './ImageUpload';
import PostToolBar from './PostToolBar';

export default function CreatePostForm({
    title,
    body,
    error,
    imagePreview,
    fileInputRef,
    isSubmitting = false,
    communityId = '',
    onTitleChange,
    onBodyChange,
    onPublish,
    onImageSelect,
    onImageRemove,
}) {
    const isReadyToPost = title.trim().length > 0 && Boolean(communityId) && !isSubmitting;

    return (
        <form onSubmit={onPublish} className="space-y-4">
            <div className="relative">
                <input
                    type="text"
                    placeholder="Title (required)*"
                    maxLength={300}
                    value={title}
                    onChange={(event) => onTitleChange(event.target.value)}
                    className="w-full rounded-xl border border-gray-200 px-4 py-3 text-lg font-medium tracking-tight text-black placeholder-gray-400 focus:border-gray-400 focus:outline-none transition shadow-xs"
                    required
                />
            </div>

            <div>
                <button
                    type="button"
                    className="flex items-center gap-1.5 rounded-full border border-gray-200 px-3 py-1 text-xs font-semibold text-gray-600 transition-colors hover:bg-gray-50"
                >
                    <Sparkles size={12} className="text-gray-400" />
                    Add tags
                </button>
            </div>

            <div className="space-y-2">
                <textarea
                    placeholder="Body text (optional)"
                    rows={8}
                    value={body}
                    onChange={(event) => onBodyChange(event.target.value)}
                    className="w-full resize-none rounded-xl border border-gray-200 p-4 text-sm leading-relaxed text-black placeholder-gray-400 focus:border-gray-400 focus:outline-none transition shadow-xs"
                />

                <PostToolBar onAddImage={() => fileInputRef.current?.click()} />
                <ImageUpload
                    imagePreview={imagePreview}
                    onImageSelect={onImageSelect}
                    onRemove={onImageRemove}
                    inputRef={fileInputRef}
                />
            </div>

            <div className="flex items-center justify-end gap-3 border-t border-gray-100 pt-4">
                {error && <p className="text-xs font-medium text-red-500 mr-auto">{error}</p>}
                {!title.trim() && !error && (
                    <span className="text-xs text-gray-400 mr-auto">Enter a title to enable posting</span>
                )}
                {!communityId && title.trim() && !error && (
                    <span className="text-xs text-amber-600 mr-auto">Please select a community above</span>
                )}
                <button
                    type="button"
                    className="cursor-not-allowed rounded-full bg-gray-50 px-4 py-2 text-xs font-bold text-gray-400 transition-colors"
                    disabled
                >
                    Save Draft
                </button>
                <button
                    type="submit"
                    disabled={!isReadyToPost}
                    className={`rounded-full px-5 py-2 text-xs font-bold transition-all ${
                        isReadyToPost
                            ? 'cursor-pointer bg-orange-600 text-white shadow-sm hover:bg-orange-700'
                            : 'cursor-not-allowed bg-gray-100 text-gray-400'
                    }`}
                >
                    {isSubmitting ? 'Posting...' : 'Post'}
                </button>
            </div>
        </form>
    );
}