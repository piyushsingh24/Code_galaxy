import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Search, Filter, BookOpen, Clock, User, ArrowRight, Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Link } from 'react-router-dom';
import Navbar from '@/components/layout/Navbar';

interface Blog {
    _id: string;
    title: string;
    content: string;
    author: string;
    tags: string[];
    createdAt: string;
    image?: string;
}

const Blogs = () => {
    const [blogs, setBlogs] = useState<Blog[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('All');
    const [isLoggedIn, setIsLoggedIn] = useState(false);

    const categories = ['All', 'LinkedList', 'Tree', 'Variable', 'Frontend', 'Backend'];

    useEffect(() => {
        const userInfo = localStorage.getItem('userInfo');
        if (userInfo) {
            setIsLoggedIn(true);
        }

        const fetchBlogs = async () => {
            try {
                const response = await fetch(`${import.meta.env.VITE_API_URL}/api/blogs`);
                const data = await response.json();
                setBlogs(data);
            } catch (error) {
                console.error('Error fetching blogs:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchBlogs();
    }, []);

    const filteredBlogs = blogs.filter(blog => {
        const matchesSearch = 
            blog.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            blog.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
            blog.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
        
        const matchesCategory = selectedCategory === 'All' || 
            blog.tags.some(tag => tag.toLowerCase() === selectedCategory.toLowerCase());

        return matchesSearch && matchesCategory;
    });

    return (
        <div className="min-h-screen bg-background">
            <Navbar isLoggedIn={isLoggedIn} />
            
            <main className="max-w-7xl mx-auto px-4 pt-24 pb-12">
                <header className="mb-12">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="flex flex-col md:flex-row md:items-center justify-between gap-6"
                    >
                        <div>
                            <h1 className="font-display text-4xl font-bold text-foreground mb-4">
                                Developer <span className="text-glow-cyan text-cq-cyan">Blogs</span>
                            </h1>
                            <p className="text-muted-foreground text-lg max-w-2xl">
                                Insights, tutorials, and stories from the CodeGalaxy community.
                            </p>
                        </div>
                        {isLoggedIn && (
                            <Link to="/blogs/create">
                                <Button className="gap-2 bg-gradient-to-r from-cq-cyan to-cq-purple hover:opacity-90 transition-opacity">
                                    <Plus className="h-5 w-5" />
                                    Write a Post
                                </Button>
                            </Link>
                        )}
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="mt-8 space-y-6"
                    >
                        <div className="flex flex-col md:flex-row gap-4">
                            <div className="relative flex-1">
                                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                                <Input
                                    placeholder="Search blogs by title, tags, or content..."
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    className="pl-10 bg-card border-border/50 focus:border-primary"
                                />
                            </div>
                            <Button variant="outline" className="gap-2 self-start md:self-auto border-border/50">
                                <Filter className="h-5 w-5" />
                                More Filters
                            </Button>
                        </div>

                        <div className="flex flex-wrap gap-2">
                            {categories.map((category) => (
                                <Button
                                    key={category}
                                    variant={selectedCategory === category ? "default" : "outline"}
                                    size="sm"
                                    onClick={() => setSelectedCategory(category)}
                                    className={`rounded-full px-6 ${
                                        selectedCategory === category 
                                        ? "bg-primary text-primary-foreground" 
                                        : "border-border/50 text-muted-foreground hover:text-foreground"
                                    }`}
                                >
                                    {category}
                                </Button>
                            ))}
                        </div>
                    </motion.div>
                </header>

                {loading ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {[1, 2, 3, 4, 5, 6].map((i) => (
                            <div key={i} className="h-80 rounded-2xl bg-card animate-pulse border border-border/20" />
                        ))}
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {filteredBlogs.map((blog, index) => (
                            <motion.article
                                key={blog._id}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.1 }}
                                className="group relative rounded-2xl border border-border/50 bg-card/50 overflow-hidden hover:border-primary/50 transition-all duration-300 flex flex-col"
                            >
                                <div className="h-48 overflow-hidden bg-muted">
                                    {blog.image ? (
                                        <img 
                                            src={blog.image} 
                                            alt={blog.title} 
                                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                        />
                                    ) : (
                                        <div className="w-full h-full bg-gradient-to-br from-cq-dark/50 to-muted flex items-center justify-center">
                                            <BookOpen className="h-12 w-12 text-muted-foreground opacity-20" />
                                        </div>
                                    )}
                                </div>
                                
                                <div className="p-6 flex flex-col flex-1">
                                    <div className="flex gap-2 mb-4 overflow-x-auto no-scrollbar">
                                        {blog.tags.map(tag => (
                                            <span key={tag} className="px-2 py-1 rounded-md bg-primary/10 text-primary text-xs font-medium whitespace-nowrap">
                                                #{tag}
                                            </span>
                                        ))}
                                    </div>
                                    
                                    <h3 className="text-xl font-bold text-foreground mb-3 line-clamp-2 group-hover:text-primary transition-colors">
                                        {blog.title}
                                    </h3>
                                    
                                    <p className="text-muted-foreground text-sm line-clamp-3 mb-6 flex-1">
                                        {blog.content.substring(0, 150)}...
                                    </p>
                                    
                                    <div className="flex items-center justify-between mt-auto pt-4 border-t border-border/30">
                                        <div className="flex items-center gap-2">
                                            <div className="h-8 w-8 rounded-full bg-cq-cyan/20 flex items-center justify-center text-xs font-bold text-cq-cyan">
                                                {blog.author.charAt(0)}
                                            </div>
                                            <div>
                                                <p className="text-xs font-medium text-foreground">{blog.author}</p>
                                                <div className="flex items-center gap-1 text-[10px] text-muted-foreground">
                                                    <Clock className="h-3 w-3" />
                                                    {new Date(blog.createdAt).toLocaleDateString()}
                                                </div>
                                            </div>
                                        </div>
                                        <Link to={`/blogs/${blog._id}`}>
                                            <Button variant="ghost" size="sm" className="group/btn gap-1 hover:text-primary">
                                                Read More
                                                <ArrowRight className="h-4 w-4 transition-transform group-hover/btn:translate-x-1" />
                                            </Button>
                                        </Link>
                                    </div>
                                </div>
                            </motion.article>
                        ))}
                    </div>
                )}

                {!loading && filteredBlogs.length === 0 && (
                    <div className="text-center py-24 border border-dashed border-border/50 rounded-2xl">
                        <BookOpen className="h-16 w-16 text-muted-foreground mx-auto mb-4 opacity-20" />
                        <h2 className="text-2xl font-bold text-foreground">No blogs found</h2>
                        <p className="text-muted-foreground mt-2">Try adjusting your filters or search query.</p>
                        <Button 
                            variant="link" 
                            onClick={() => {
                                setSelectedCategory('All');
                                setSearchQuery('');
                            }}
                            className="mt-4 text-primary"
                        >
                            Reset all filters
                        </Button>
                    </div>
                )}
            </main>
        </div>
    );
};

export default Blogs;
