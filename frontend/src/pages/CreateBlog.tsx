import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Save, Image as ImageIcon, Tag, Send, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { toast } from 'sonner';
import Navbar from '@/components/layout/Navbar';

const CreateBlog = () => {
    const navigate = useNavigate();
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [currentUser, setCurrentUser] = useState<any>(null);
    const [isLoading, setIsLoading] = useState(false);
    
    const [formData, setFormData] = useState({
        title: '',
        content: '',
        image: '',
        tags: '',
    });

    useEffect(() => {
        const userInfo = localStorage.getItem('userInfo');
        if (userInfo) {
            setIsLoggedIn(true);
            setCurrentUser(JSON.parse(userInfo));
        } else {
            toast.error('You must be logged in to create a blog');
            navigate('/register');
        }
    }, [navigate]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        
        if (!formData.title || !formData.content) {
            toast.error('Title and Content are required');
            return;
        }

        setIsLoading(true);

        try {
            const tagsArray = formData.tags.split(',').map(tag => tag.trim()).filter(tag => tag.length > 0);
            
            const response = await fetch(`${import.meta.env.VITE_API_URL}/api/blogs`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${currentUser.token}`
                },
                body: JSON.stringify({
                    title: formData.title,
                    content: formData.content,
                    image: formData.image,
                    tags: tagsArray
                })
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || 'Failed to create blog');
            }

            toast.success('Blog post published successfully!');
            navigate(`/blogs/${data._id}`);
        } catch (error: any) {
            toast.error(error.message);
        } finally {
            setIsLoading(false);
        }
    };

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    return (
        <div className="min-h-screen bg-background">
            <Navbar isLoggedIn={isLoggedIn} />
            
            <main className="max-w-4xl mx-auto px-4 pt-24 pb-12">
                <button 
                    onClick={() => navigate(-1)} 
                    className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-8 group"
                >
                    <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
                    Back
                </button>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                >
                    <div className="mb-12">
                        <h1 className="font-display text-4xl font-bold text-foreground mb-4">
                            Write a <span className="text-glow-purple text-cq-purple">Post</span>
                        </h1>
                        <p className="text-muted-foreground">Share your knowledge with the CodeGalaxy community.</p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-8">
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-muted-foreground ml-1">Title</label>
                            <Input
                                name="title"
                                value={formData.title}
                                onChange={handleInputChange}
                                placeholder="Enter an eye-catching title..."
                                className="text-2xl font-bold h-16 bg-card border-border/50 focus:border-primary px-6"
                                required
                            />
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-medium text-muted-foreground ml-1">Featured Image URL (Optional)</label>
                            <div className="relative">
                                <ImageIcon className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                                <Input
                                    name="image"
                                    value={formData.image}
                                    onChange={handleInputChange}
                                    placeholder="https://images.unsplash.com/..."
                                    className="pl-12 bg-card border-border/50 focus:border-primary"
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-medium text-muted-foreground ml-1">Tags (comma separated)</label>
                            <div className="relative">
                                <Tag className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                                <Input
                                    name="tags"
                                    value={formData.tags}
                                    onChange={handleInputChange}
                                    placeholder="react, tutorial, architecture..."
                                    className="pl-12 bg-card border-border/50 focus:border-primary"
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-medium text-muted-foreground ml-1">Content</label>
                            <Textarea
                                name="content"
                                value={formData.content}
                                onChange={handleInputChange}
                                placeholder="Write your story here... (Markdown supported soon)"
                                className="min-h-[400px] bg-card border-border/50 focus:border-primary p-6 text-lg leading-relaxed resize-none"
                                required
                            />
                        </div>

                        <div className="flex items-center justify-end gap-4 pt-8">
                            <Button 
                                type="button" 
                                variant="ghost" 
                                onClick={() => navigate('/blogs')}
                                className="text-muted-foreground"
                            >
                                <X className="h-4 w-4 mr-2" />
                                Cancel
                            </Button>
                            <Button 
                                type="submit" 
                                disabled={isLoading}
                                className="gap-2 bg-gradient-to-r from-cq-cyan to-cq-purple px-8 h-12 text-lg font-bold"
                            >
                                {isLoading ? (
                                    <span className="h-5 w-5 border-2 border-cq-dark border-t-transparent rounded-full animate-spin"></span>
                                ) : (
                                    <>
                                        <Send className="h-5 w-5" />
                                        Publish Post
                                    </>
                                )}
                            </Button>
                        </div>
                    </form>
                </motion.div>
            </main>
        </div>
    );
};

export default CreateBlog;
