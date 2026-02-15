import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, User, Clock, Share2, MessageSquare, BookOpen, Trash2, Edit } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';
import Navbar from '@/components/layout/Navbar';

interface Blog {
    _id: string;
    title: string;
    content: string;
    author: string;
    tags: string[];
    createdAt: string;
    image?: string;
    user: string;
}

const BlogDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [blog, setBlog] = useState<Blog | null>(null);
    const [loading, setLoading] = useState(true);
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [currentUser, setCurrentUser] = useState<any>(null);

    useEffect(() => {
        const userInfo = localStorage.getItem('userInfo');
        if (userInfo) {
            setIsLoggedIn(true);
            setCurrentUser(JSON.parse(userInfo));
        }

        const fetchBlog = async () => {
            try {
                const response = await fetch(`${import.meta.env.VITE_API_URL}/api/blogs/${id}`);
                if (!response.ok) throw new Error('Blog not found');
                const data = await response.json();
                setBlog(data);
            } catch (error) {
                console.error('Error fetching blog:', error);
                toast.error('Blog not found');
                navigate('/blogs');
            } finally {
                setLoading(false);
            }
        };

        fetchBlog();
    }, [id, navigate]);

    const handleDelete = async () => {
        if (!confirm('Are you sure you want to delete this blog?')) return;

        try {
            const response = await fetch(`${import.meta.env.VITE_API_URL}/api/blogs/${id}`, {
                method: 'DELETE',
                headers: {
                    'Authorization': `Bearer ${currentUser.token}`
                }
            });

            if (response.ok) {
                toast.success('Blog deleted successfully');
                navigate('/blogs');
            } else {
                const data = await response.json();
                throw new Error(data.message || 'Failed to delete blog');
            }
        } catch (error: any) {
            toast.error(error.message);
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen bg-background flex items-center justify-center">
                <div className="h-8 w-8 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
            </div>
        );
    }

    if (!blog) return null;

    const isOwner = currentUser && currentUser._id === blog.user;

    return (
        <div className="min-h-screen bg-background">
            <Navbar isLoggedIn={isLoggedIn} />
            
            <main className="max-w-4xl mx-auto px-4 pt-24 pb-12">
                <Link to="/blogs" className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-8 group">
                    <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
                    Back to Blogs
                </Link>

                <article>
                    <motion.header
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="mb-12"
                    >
                        <div className="flex gap-2 mb-6">
                            {blog.tags.map(tag => (
                                <span key={tag} className="px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold">
                                    #{tag}
                                </span>
                            ))}
                        </div>
                        
                        <h1 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-8 leading-tight">
                            {blog.title}
                        </h1>
                        
                        <div className="flex flex-wrap items-center justify-between gap-6 pb-8 border-b border-border/30">
                            <div className="flex items-center gap-3">
                                <div className="h-12 w-12 rounded-full bg-gradient-to-br from-cq-cyan to-cq-purple flex items-center justify-center text-cq-dark font-bold text-lg">
                                    {blog.author.charAt(0)}
                                </div>
                                <div>
                                    <p className="font-medium text-foreground">{blog.author}</p>
                                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                        <Clock className="h-4 w-4" />
                                        {new Date(blog.createdAt).toLocaleDateString(undefined, { 
                                            year: 'numeric', 
                                            month: 'long', 
                                            day: 'numeric' 
                                        })}
                                    </div>
                                </div>
                            </div>
                            
                            <div className="flex items-center gap-3">
                                {isOwner && (
                                    <>
                                        <Button variant="outline" size="sm" className="gap-2 border-border/50 text-muted-foreground hover:text-foreground">
                                            <Edit className="h-4 w-4" />
                                            Edit
                                        </Button>
                                        <Button onClick={handleDelete} variant="destructive" size="sm" className="gap-2">
                                            <Trash2 className="h-4 w-4" />
                                            Delete
                                        </Button>
                                    </>
                                )}
                                <Button variant="outline" size="icon" className="rounded-full border-border/50">
                                    <Share2 className="h-4 w-4" />
                                </Button>
                                <Button variant="outline" size="icon" className="rounded-full border-border/50">
                                    <MessageSquare className="h-4 w-4" />
                                </Button>
                            </div>
                        </div>
                    </motion.header>

                    {blog.image && (
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: 0.2 }}
                            className="mb-12 rounded-3xl overflow-hidden aspect-video bg-muted border border-border/30 shadow-2xl"
                        >
                            <img src={blog.image} alt={blog.title} className="w-full h-full object-cover" />
                        </motion.div>
                    )}

                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.3 }}
                        className="prose prose-invert prose-cq-cyan max-w-none"
                    >
                        {blog.content.split('\n').map((paragraph, i) => (
                            <p key={i} className="text-muted-foreground text-lg leading-relaxed mb-6">
                                {paragraph}
                            </p>
                        ))}
                    </motion.div>

                    <motion.footer
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.4 }}
                        className="mt-16 pt-12 border-t border-border/30 text-center"
                    >
                        <BookOpen className="h-10 w-10 text-muted-foreground mx-auto mb-4 opacity-20" />
                        <h3 className="text-xl font-bold text-foreground mb-4">CodeGalaxy Community</h3>
                        <p className="text-muted-foreground max-w-md mx-auto mb-8">
                            Enjoyed this post? join the community to discuss more coding topics and share your own knowledge.
                        </p>
                        <Link to="/register">
                            <Button variant="hero">Sign Up to Contribute</Button>
                        </Link>
                    </motion.footer>
                </article>
            </main>
        </div>
    );
};

export default BlogDetail;
