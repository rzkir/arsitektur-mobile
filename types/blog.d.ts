interface BlogsAuthor {
    name: string;
    role: string;
    photoURL: string;
}

interface BlogsItem {
    id: string;
    title: string;
    slug: string;
    description: string;
    category: string;
    thumbnail: string;
    author: BlogsAuthor;
    status: string;
    createdAt: string;
}

interface BlogsPagination {
    hasNextPage: boolean;
    hasPrevPage: boolean;
    totalPages: number;
    totalItems: number;
}

interface BlogsResponse {
    statusCode: number;
    statusMessage: string;
    message: string;
    ok: boolean;
    data: BlogsItem[];
    pagination: BlogsPagination;
}

interface BlogCardProps {
    blog: BlogsItem;
    onBookmark?: (blogId: string) => void;
}

interface BlogTabsProps {
    activeTab: string;
    onTabChange: (tab: string) => void;
    blogs: BlogsItem[];
}

//================ Blog Details
interface BlogRelatedItem {
    id: string;
    title: string;
    slug: string;
    thumbnail: string;
    category: string;
    createdAt: string;
}

interface BlogDetailsData {
    id: string;
    title: string;
    slug: string;
    thumbnail: string;
    description: string;
    category: string;
    author: BlogsAuthor;
    content: string;
    createdAt: string;
    related: BlogRelatedItem[];
}

interface BlogDetailsResponse {
    statusCode: number;
    statusMessage: string;
    message: string;
    ok: boolean;
    data: BlogDetailsData;
}

interface ContentLayoutProps {
    initialQuery?: string;
}

interface SortSectionProps {
    sortBy: string
    showSortOptions: boolean
    sortOptions: string[]
    handleSortChange: (option: string) => void
    toggleSortOptions: () => void
}

interface HeroBannerProps {
    latestBlog: any | null
    router: any
}
