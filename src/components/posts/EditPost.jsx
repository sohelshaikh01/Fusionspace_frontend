import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context';
import { useParams, Navigate } from 'react-router-dom';
import PostForm from "../posts/PostForm.jsx";
import { usePost } from '../../context/PostContext.jsx';
import Loader from '../common/Loader';

const EditPost = () => {
    const [post, setPost] = useState(null);
    const { postId } = useParams();
    const { getPostById, error } = usePost();
    const { isUser } = useAuth();

    useEffect(() => {
        if (postId) {
            const fetchPost = async () => {
                const result = await getPostById(postId);
                if (result.success) {
                    setPost(result.data);
                }
            };
            fetchPost();
        }
    }, [postId]); // Only re-run if postId changes

    if (!post && error) return <p className="p-6 text-center font-bold">{error}</p>;
    if (post && post.owner?._id !== isUser?._id) return <Navigate to={`/posts/${postId}`} replace />;
    if (!post || post._id !== postId) return <Loader label="Loading Post Data..." />;

    return (
        <div className="w-full sm:p-4 bg-[#F2F2F2] dark:bg-[var(--bg-main)] min-h-screen">
            <div className="max-w-2xl mx-auto">
                <PostForm post={post} />
            </div>
        </div>
    );
}

export default EditPost;



