import { useState, useEffect, useCallback } from 'react';

import { fetchBlogs } from "@/config/lib/FetchBlog";

export function useStateSearch(initialQuery: string = '') {
    const [searchQuery, setSearchQuery] = useState(initialQuery);
    const [blogs, setBlogs] = useState<BlogsItem[]>([]);
    const [filteredBlogs, setFilteredBlogs] = useState<BlogsItem[]>([]);
    const [latestBlogs, setLatestBlogs] = useState<BlogsItem[]>([]);
    const [loading, setLoading] = useState(true);
    const [selectedBlog, setSelectedBlog] = useState<string | null>(null);
    const [activeTab, setActiveTab] = useState<'grid' | 'list'>('grid');
    const [isGridView, setIsGridView] = useState(activeTab === 'grid');

    const loadBlogs = useCallback(async () => {
        try {
            setLoading(true);
            const response = await fetchBlogs(1);
            setBlogs(response.data);
            // Set 3 data terbaru untuk ditampilkan ketika tidak ada search query
            setLatestBlogs(response.data.slice(0, 4));
        } catch (error) {
            console.error('Error loading blogs:', error);
        } finally {
            setLoading(false);
        }
    }, []);

    const searchBlogs = useCallback(() => {
        if (!searchQuery.trim()) {
            setFilteredBlogs([]);
            return;
        }

        const query = searchQuery.toLowerCase();
        const filtered = blogs.filter(blog =>
            blog.title.toLowerCase().includes(query) ||
            blog.description.toLowerCase().includes(query) ||
            blog.author.name.toLowerCase().includes(query)
        );

        setFilteredBlogs(filtered);
    }, [searchQuery, blogs]);

    useEffect(() => {
        loadBlogs();
    }, [loadBlogs]);

    useEffect(() => {
        searchBlogs();
    }, [searchBlogs]);

    useEffect(() => {
        setIsGridView(activeTab === 'grid');
    }, [activeTab]);

    const handleSearch = (text: string) => {
        setSearchQuery(text);
    };

    const clearSearch = () => {
        setSearchQuery('');
    };

    return {
        searchQuery,
        blogs,
        filteredBlogs,
        latestBlogs,
        loading,
        selectedBlog,
        activeTab,
        isGridView,
        setSelectedBlog,
        setActiveTab,
        handleSearch,
        clearSearch
    };
}
