'use client';

import Link from 'next/link'
import { PageIntro, CoverArt } from '@/components/Design'
import { useEffect, useState, useCallback } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { Search, Filter, Clock, User, Calendar, ChevronLeft, ChevronRight } from 'lucide-react';
import Image from 'next/image';

interface Article {
  id: string;
  title: string;
  excerpt: string;
  slug: string;
  category: string;
  personality_type: number | null;
  author: string;
  published_at: string;
  reading_time: number;
  featured_image: string | null;
}

interface PaginationInfo {
  currentPage: number;
  totalPages: number;
  totalCount: number;
  hasNextPage: boolean;
  hasPrevPage: boolean;
  limit: number;
}

const ArticlesPageClient = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [articles, setArticles] = useState<Article[]>([]);
  const [pagination, setPagination] = useState<PaginationInfo | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  
  // Filter states
  const [searchQuery, setSearchQuery] = useState(searchParams.get('search') || '');
  const selectedCategory = searchParams.get('category') || ''
  const selectedType = searchParams.get('personality_type') || ''
  const [showFilters, setShowFilters] = useState(false);

  const categories = ['Personality Types', 'Self-Development', 'Relationships', 'Workplace']

  const personalityTypes = [
    { number: 1, name: 'The Perfectionist' },
    { number: 2, name: 'The Helper' },
    { number: 3, name: 'The Achiever' },
    { number: 4, name: 'The Individualist' },
    { number: 5, name: 'The Investigator' },
    { number: 6, name: 'The Loyalist' },
    { number: 7, name: 'The Enthusiast' },
    { number: 8, name: 'The Challenger' },
    { number: 9, name: 'The Peacemaker' }
  ];

  const fetchArticles = useCallback(async (page: number, signal: AbortSignal) => {
    try {
      setLoading(true);
      const params = new URLSearchParams();
      params.set('page', page.toString());
      params.set('limit', '12');
      
      const query = searchParams.get('search')
      if (query) params.set('search', query);
      if (selectedCategory) params.set('category', selectedCategory);
      if (selectedType) params.set('personality_type', selectedType);

      const response = await fetch(`/api/articles?${params.toString()}`, { signal });
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to fetch articles');
      }

      setArticles(data.articles);
      setPagination(data.pagination);
      setError(null);
    } catch (err) {
      if (signal.aborted) return
      setError(err instanceof Error ? err.message : 'Failed to load articles');
      console.error('Error fetching articles:', err);
    } finally {
      if (!signal.aborted) setLoading(false);
    }
  }, [searchParams, selectedCategory, selectedType]);

  useEffect(() => {
    const page = parseInt(searchParams.get('page') || '1');
    setSearchQuery(searchParams.get('search') || '')
    const controller = new AbortController()
    fetchArticles(page, controller.signal)
    return () => controller.abort()
  }, [searchParams, fetchArticles]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    updateFilters({ search: searchQuery, page: '1' });
  };

  const updateFilters = (newFilters: Record<string, string>) => {
    const params = new URLSearchParams(searchParams.toString());
    
    Object.entries(newFilters).forEach(([key, value]) => {
      if (value) {
        params.set(key, value);
      } else {
        params.delete(key);
      }
    });

    router.push(`/articles?${params.toString()}`, {scroll:false});
  };

  const clearFilters = () => {
    setSearchQuery('');
    router.push('/articles');
  };

  const formatDate = (dateString: string) => {
    if (!dateString) return 'Unknown Date';
    
    const date = new Date(dateString);
    if (isNaN(date.getTime())) {
      return 'Unknown Date';
    }
    
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <div className="editorial">
      <PageIntro label="The journal" title="Enneagram" accent="articles">
        Explore the motivations behind each type and find practical ideas for relationships and personal growth.
      </PageIntro>
      <div className="shell section-space">
        {/* Search and Filters */}
        <div className="panel mb-8">
          {/* Search Bar */}
          <form onSubmit={handleSearch} className="mb-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-body w-5 h-5" />
              <input
                type="text"
                aria-label="Search articles" placeholder="Search articles…"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-28 py-3 border border-line rounded-lg focus:ring-2 focus:ring-action focus:border-transparent"
              />
              <button
                type="submit"
                className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-action hover:bg-ink text-white px-4 py-1.5 rounded-full text-sm font-medium transition-colors"
              >
                Search
              </button>
            </div>
          </form>

          {/* Filter Toggle */}
          <div className="flex items-center justify-between">
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="flex items-center text-body hover:text-ink transition-colors"
            >
              <Filter className="w-4 h-4 mr-2" />
              Filters
            </button>
            
            {(selectedCategory || selectedType || searchQuery) && (
              <button
                onClick={clearFilters}
                className="text-sm text-action hover:text-action transition-colors"
              >
                Clear all filters
              </button>
            )}
          </div>

          {/* Filters */}
          {showFilters && (
            <div className="mt-4 pt-4 border-t border-line">
              <div className="grid md:grid-cols-2 gap-4">
                {/* Category Filter */}
                <div>
                  <label className="block text-sm font-medium text-body mb-2">
                    Category
                  </label>
                  <select
                    aria-label="Category" value={selectedCategory}
                    onChange={(e) => {
                      updateFilters({ category: e.target.value, page: '1' });
                    }}
                    className="w-full px-3 py-2 border border-line rounded-lg focus:ring-2 focus:ring-action focus:border-transparent"
                  >
                    <option value="">All Categories</option>
                    {categories.map(category => (
                      <option key={category} value={category.toLowerCase().replace(/ /g, '-')}>
                        {category}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Personality Type Filter */}
                <div>
                  <label className="block text-sm font-medium text-body mb-2">
                    Personality Type
                  </label>
                  <select
                    aria-label="Personality type" value={selectedType}
                    onChange={(e) => {
                      updateFilters({ personality_type: e.target.value, page: '1' });
                    }}
                    className="w-full px-3 py-2 border border-line rounded-lg focus:ring-2 focus:ring-action focus:border-transparent"
                  >
                    <option value="">All Types</option>
                    {personalityTypes.map(type => (
                      <option key={type.number} value={type.number.toString()}>
                        {type.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Results Info */}
        {loading && <p role="status">Loading articles…</p>}
        {pagination && pagination.totalCount > 0 && (
          <div className="mb-6">
            <p className="text-body">
              Showing {((pagination.currentPage - 1) * pagination.limit) + 1} - {Math.min(pagination.currentPage * pagination.limit, pagination.totalCount)} of {pagination.totalCount} articles
            </p>
          </div>
        )}

        {/* Error State */}
        {error && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-8">
            <p className="text-rust">{error}</p>
          </div>
        )}

        {/* Articles Grid */}
        {articles.length > 0 ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {articles.map((article) => (
              <Link key={article.id} className="read-card" href={`/articles/${article.slug}`}>
                {article.featured_image ? (
                  <div className="aspect-video relative">
                    <Image src={article.featured_image} alt="" fill className="object-cover"/>
                  </div>
                ) : <CoverArt id={article.id} type={article.personality_type}/>}
                {/* Content */}
                <div className="p-6">
                  {/* Category & Type */}
                  <div className="flex items-center justify-between mb-3">
                    <span className="inline-block bg-sage text-action text-xs font-medium px-2.5 py-0.5 rounded-full">
                      {article.category}
                    </span>
                    {article.personality_type && (
                      <span className="text-xs text-body">
                        Type {article.personality_type}
                      </span>
                    )}
                  </div>

                  {/* Title */}
                  <h2 className="mb-3 line-clamp-2">
                    {article.title}
                  </h2>

                  {/* Excerpt */}
                  <p className="text-body mb-4 line-clamp-3">
                    {article.excerpt}
                  </p>

                  {/* Meta Info */}
                  <div className="flex items-center justify-between text-sm text-body">
                    <div className="flex items-center space-x-4">
                      <div className="flex items-center">
                        <Clock className="w-4 h-4 mr-1" />
                        {article.reading_time || 5} min
                      </div>
                    </div>
                    <div className="flex items-center">
                      <Calendar className="w-4 h-4 mr-1" />
                      {formatDate(article.published_at)}
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          !loading && (
            <div className="text-center py-12">
              <h3 className="mb-2">
                No articles found
              </h3>
              <p className="text-body mb-6">
                Try adjusting your search criteria or filters
              </p>
              <button
                onClick={clearFilters}
                className="pill"
              >
                Clear Filters
              </button>
            </div>
          )
        )}

        {/* Pagination */}
        {pagination && pagination.totalPages > 1 && (
          <div className="flex items-center justify-center space-x-2">
            <button
              onClick={() => updateFilters({ page: (pagination.currentPage - 1).toString() })}
              disabled={!pagination.hasPrevPage}
              className="flex items-center px-4 py-2 text-sm font-medium text-body bg-white border border-line rounded-lg hover:bg-sage disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <ChevronLeft className="w-4 h-4 mr-1" />
              Previous
            </button>

            {/* Page Numbers */}
            <div className="flex space-x-1">
              {Array.from({ length: Math.min(5, pagination.totalPages) }, (_, i) => {
                const pageNum = Math.max(1, pagination.currentPage - 2) + i;
                if (pageNum > pagination.totalPages) return null;
                
                return (
                  <button
                    key={pageNum}
                    onClick={() => updateFilters({ page: pageNum.toString() })}
                    className={`px-3 py-2 text-sm font-medium rounded-lg ${
                      pageNum === pagination.currentPage
                        ? 'bg-action text-white'
                        : 'text-body bg-white border border-line hover:bg-sage'
                    }`}
                  >
                    {pageNum}
                  </button>
                );
              })}
            </div>

            <button
              onClick={() => updateFilters({ page: (pagination.currentPage + 1).toString() })}
              disabled={!pagination.hasNextPage}
              className="flex items-center px-4 py-2 text-sm font-medium text-body bg-white border border-line rounded-lg hover:bg-sage disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Next
              <ChevronRight className="w-4 h-4 ml-1" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default ArticlesPageClient;