import React, { useState, useRef, useEffect } from 'react';
import { useAuthStore } from '../../../store/authstore';
import { useCommunityStore } from '../../../store/communityStore';
import { usePostStore } from '../../../store/postStore';
import api from '../../../services/api';
import { useNavigate } from 'react-router-dom';
import CreatePostTopSection from '../components/CreatePostTopSection';
import CreatePostForm from '../components/CreatePostForm';


export default function CreatePostPage() {
    const { user } = useAuthStore();
    const [title, setTitle] = useState('');
    const [error, setError] = useState('');
    const [body, setBody] = useState('');
    const [selectedTarget, setSelectedTarget] = useState('Select a community');
    const [communityId, setCommunityId] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);
    const { communities, fetchCommunities } = useCommunityStore();
    const navigate = useNavigate();
    const [image, setImage] = useState(null);
    const [imagePreview, setImagePreview] = useState(null);
    const fileInputRef = useRef(null);

    useEffect(() => {
        fetchCommunities();
    }, [fetchCommunities]);

    // Automatically pre-select first community when communities load
    useEffect(() => {
        if (!communityId && communities && communities.length > 0) {
            setCommunityId(communities[0].communityId);
            setSelectedTarget(`r/${communities[0].name}`);
        }
    }, [communities, communityId]);

    const handlePublish = async (e) => {
        e.preventDefault();
        setError('');

        if (!title.trim()) return setError('Please enter a title for your post.');
        if (!communityId) return setError('Please select a community.');

        setIsSubmitting(true);
        try {
            const formData = new FormData();
            formData.append('title', title.trim());
            if (body.trim()) formData.append('body', body.trim());
            formData.append('communityId', communityId);
            if (image) formData.append('image', image);

            await api.post('/post', formData);
            usePostStore.getState().invalidateCache();
            navigate('/');
        } catch (err) {
            const msg = err.response?.data?.message || err.message || 'Failed to create post. Please try again.';
            setError(msg);
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (!file) {
            setImage(null);
            setImagePreview(null);
            return;
        }

        setImage(file);
        setImagePreview(URL.createObjectURL(file));
    };

    return (
        <div className="min-h-screen bg-white text-black font-sans antialiased selection:bg-gray-100">
            <div className="max-w-310 mx-auto px-4 py-8 lg:px-12">
                <div className="max-w-185 space-y-6">

                    <div className="flex items-center justify-between border-b border-gray-100 pb-3">
                        <CreatePostTopSection
                            user={user}
                            selectedTarget={selectedTarget}
                            onSelectTarget={setSelectedTarget}
                            onSelectCommunity={setCommunityId}
                        />
                        <button type="button" className="text-xs font-bold text-gray-600 transition-colors hover:text-black"> Drafts</button>
                    </div>

                    <CreatePostForm
                        title={title}
                        body={body}
                        error={error}
                        imagePreview={imagePreview}
                        fileInputRef={fileInputRef}
                        isSubmitting={isSubmitting}
                        communityId={communityId}
                        onTitleChange={setTitle}
                        onBodyChange={setBody}
                        onPublish={handlePublish}
                        onImageSelect={handleImageChange}
                        onImageRemove={() => {
                            setImage(null);
                            setImagePreview(null);
                        }}
                    />

                </div>
            </div>
        </div>
    );
}