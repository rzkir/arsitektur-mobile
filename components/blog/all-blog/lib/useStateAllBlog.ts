import { useState, useEffect, useCallback } from 'react'
    ;
import { fetchBlogs } from "@/config/lib/FetchBlog";

export const useStateAllBlog = () => {
    const [blogs, setBlogs] = useState<BlogsItem[]>([]);
    const [sortedBlogs, setSortedBlogs] = useState<BlogsItem[]>([]);
    const [latestBlog, setLatestBlog] = useState<BlogsItem | null>(null);
    const [loading, setLoading] = useState(true);
    const [loadingMore, setLoadingMore] = useState(false);
    const [currentPage, setCurrentPage] = useState(1);
    const [hasNextPage, setHasNextPage] = useState(true);
    const [sortBy, setSortBy] = useState('Latest');
    const [showSortOptions, setShowSortOptions] = useState(false);

    const sortOptions = ['Latest', 'Oldest'];

    const parseCustomDate = (dateString: string) => {
        const parts = dateString.split(', ');
        const datePart = parts[0];
        const timePart = parts[1];

        const [day, month, year] = datePart.split('/');
        const [hour, minute, second] = timePart.split('.');

        return new Date(parseInt(year), parseInt(month) - 1, parseInt(day), parseInt(hour), parseInt(minute), parseInt(second));
    };

    const loadBlogs = useCallback(async () => {
        try {
            setLoading(true);
            const response = await fetchBlogs(1);
            setBlogs(response.data);
            setCurrentPage(1);
            setHasNextPage(response.pagination.hasNextPage);

            if (response.data.length > 0) {
                const sortedByDate = [...response.data].sort((a, b) =>
                    parseCustomDate(b.createdAt).getTime() - parseCustomDate(a.createdAt).getTime()
                );
                setLatestBlog(sortedByDate[0]);
            }
        } catch (error) {
            console.error('Error loading blogs:', error);
        } finally {
            setLoading(false);
        }
    }, []);

    const loadMoreBlogs = useCallback(async () => {
        if (loadingMore || !hasNextPage) return;

        try {
            setLoadingMore(true);
            const nextPage = currentPage + 1;
            const response = await fetchBlogs(nextPage);

            setBlogs(prevBlogs => [...prevBlogs, ...response.data]);
            setCurrentPage(nextPage);
            setHasNextPage(response.pagination.hasNextPage);
        } catch (error) {
            console.error('Error loading more blogs:', error);
        } finally {
            setLoadingMore(false);
        }
    }, [currentPage, hasNextPage, loadingMore]);

    const sortBlogs = useCallback(() => {
        if (blogs.length === 0) return;

        let sorted = [...blogs];

        if (latestBlog) {
            sorted = sorted.filter(blog => blog.id !== latestBlog.id);
        }

        switch (sortBy) {
            case 'Latest':
                sorted = sorted.sort((a, b) =>
                    parseCustomDate(b.createdAt).getTime() - parseCustomDate(a.createdAt).getTime()
                );
                break;
            case 'Oldest':
                sorted = sorted.sort((a, b) =>
                    parseCustomDate(a.createdAt).getTime() - parseCustomDate(b.createdAt).getTime()
                );
                break;
            default:
                break;
        }

        // Only update if the sorted array is actually different
        setSortedBlogs(prevSorted => {
            if (prevSorted.length !== sorted.length) return sorted;

            // Check if arrays are different by comparing first few items
            for (let i = 0; i < Math.min(prevSorted.length, sorted.length); i++) {
                if (prevSorted[i].id !== sorted[i].id) {
                    return sorted;
                }
            }

            return prevSorted; // No change needed
        });
    }, [blogs, sortBy, latestBlog]);

    const handleSortChange = useCallback((option: string) => {
        setSortBy(option);
        setShowSortOptions(false);
    }, []);

    const toggleSortOptions = useCallback(() => {
        setShowSortOptions(prev => !prev);
    }, []);

    useEffect(() => {
        loadBlogs();
    }, [loadBlogs]);

    useEffect(() => {
        sortBlogs();
    }, [sortBlogs]);

    return {
        // State
        blogs,
        sortedBlogs,
        latestBlog,
        loading,
        loadingMore,
        currentPage,
        hasNextPage,
        sortBy,
        showSortOptions,
        sortOptions,

        // Actions
        loadBlogs,
        loadMoreBlogs,
        handleSortChange,
        toggleSortOptions,
    };
};
