import React from 'react';
import { useState } from 'react';
import { getRegionalBlogDisplayPosts, getRegionIdFromName } from '@/lib/getRegionalBlogDisplayPosts';
import { useRegion } from '@/lib/RegionContext';
import LpImage from '@/components/ui/LpImage';

type BlogPost = {
    title: string;
    excerpt: string;
    date: string;
    image: string;
    imageFallback?: string;
    imageSrcSet?: string;
    imageWidth?: number;
    imageHeight?: number;
    category: string;
    url: string;
};

export default function Blog({
    regionName: propRegionName,
    displayName: propDisplayName,
    posts,
    fold = false,
}: {
    regionName?: string;
    displayName?: string;
    /** Latest posts resolved from the content collection at build time */
    posts?: BlogPost[];
    /** Ad keyword LP: collapse the case list. */
    fold?: boolean;
}) {
    const context = useRegion();
    const regionName = propRegionName || context.regionName;
    const displayName = propDisplayName || context.displayName;
    const regionId = getRegionIdFromName(regionName);

    const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);

    const regionalDisplayPosts: BlogPost[] =
        posts && posts.length > 0
            ? posts
            : getRegionalBlogDisplayPosts(regionId, regionName);

    const handlePostClick = (post: BlogPost) => {
        if (post.url) {
            window.location.href = post.url;
        } else {
            setSelectedPost(post);
        }
    };

    const cardBody = (post: BlogPost) => (
        <>
            <div className="h-48 overflow-hidden">
                {post.imageSrcSet ? (
                    <img
                        src={post.image}
                        srcSet={post.imageSrcSet}
                        sizes="(min-width: 768px) 50vw, 100vw"
                        width={post.imageWidth}
                        height={post.imageHeight}
                        alt={post.title}
                        className="w-full h-full object-cover transition-transform hover:scale-110"
                        loading="lazy"
                        decoding="async"
                        fetchPriority="low"
                        onError={(e) => {
                            const img = e.target as HTMLImageElement;
                            img.srcset = '';
                            img.src = post.imageFallback || '/images/rinser.webp';
                        }}
                    />
                ) : (
                    <LpImage
                        src={post.image}
                        alt={post.title}
                        sizes="(min-width: 768px) 50vw, 100vw"
                        className="w-full h-full object-cover transition-transform hover:scale-110"
                        onError={(e) => {
                            const img = e.target as HTMLImageElement;
                            img.srcset = '';
                            img.src = '/images/rinser.webp';
                        }}
                    />
                )}
            </div>
            <div className="p-6 flex-1 flex flex-col">
                <div className="flex items-center gap-2 mb-3">
                    <span className="text-xs font-bold text-primary px-2 py-1 bg-blue-50 rounded">
                        {post.category}
                    </span>
                    <span className="text-gray-400 text-xs">{post.date}</span>
                </div>
                <h3 className="text-lg font-bold text-gray-800 mb-2 group-hover:text-primary transition-colors">
                    {post.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed mb-4 flex-1">
                    {post.excerpt}
                </p>
                <span className="text-primary font-bold text-sm flex items-center gap-1">
                    詳しく見る <span className="text-lg">→</span>
                </span>
            </div>
        </>
    );

    /** Real anchors so crawlers follow region LP → 施工事例ブログ */
    const renderPostCard = (post: BlogPost, index: number) =>
        post.url ? (
            <a
                key={index}
                href={post.url}
                className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow flex flex-col no-underline"
            >
                {cardBody(post)}
            </a>
        ) : (
            <article
                key={index}
                className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow cursor-pointer flex flex-col"
                onClick={() => handlePostClick(post)}
            >
                {cardBody(post)}
            </article>
        );

    const caseList = (
        <>
            {regionalDisplayPosts.length > 0 && (
                <div className="mb-8">
                    <div className="grid md:grid-cols-2 gap-8">
                        {regionalDisplayPosts.map((post, index) => renderPostCard(post, index))}
                    </div>
                </div>
            )}

            <div className="text-center mt-12">
                <a
                    href={`/blog/?region=${encodeURIComponent(regionName)}`}
                    className="inline-block border-2 border-primary text-primary hover:bg-primary hover:text-white font-bold py-3 px-8 rounded-full transition-all"
                >
                    最新の施工事例一覧を見る →
                </a>
            </div>
        </>
    );

    return (
        <section className={fold ? 'lp-folded bg-gray-50 border-t border-gray-200' : 'py-12 bg-gray-50 border-t border-gray-200'} id="blog">
            <div className="container mx-auto px-4 md:px-8 max-w-6xl">
                {fold ? (
                    <details className="lp-fold">
                        <summary className="lp-fold-summary">
                            <h3 className="text-3xl md:text-4xl font-bold text-gray-900 text-center">
                                施工実例
                            </h3>
                        </summary>
                        <div className="lp-fold-panel">
                            <p className="text-gray-600 text-lg text-center mb-8">
                                {regionName}での活動実績
                            </p>
                            {caseList}
                        </div>
                    </details>
                ) : (
                    <>
                        <div className="text-center mb-12">
                            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                                施工実例
                            </h2>
                            <p className="text-gray-600 text-lg">
                                {regionName}での活動実績
                            </p>
                        </div>
                        {caseList}
                    </>
                )}
            </div>

            {selectedPost && (
                <div className="fixed inset-0 bg-black/60 z-[100] flex items-center justify-center p-4 backdrop-blur-sm">
                    <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 md:p-10 relative">
                        <button 
                            onClick={() => setSelectedPost(null)}
                            className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" className="lucide lucide-x"><line x1="18" x2="6" y1="6" y2="18"/><line x1="6" x2="18" y1="6" y2="18"/></svg>
                        </button>
                        <div className="mb-6">
                            <span className="text-primary font-bold text-sm bg-blue-50 px-3 py-1 rounded-full mb-4 inline-block">
                                {selectedPost.category}
                            </span>
                            {fold ? (
                                <h3 className="text-2xl md:text-3xl font-bold text-gray-900 leading-tight">
                                    {selectedPost.title}
                                </h3>
                            ) : (
                                <h2 className="text-2xl md:text-3xl font-bold text-gray-900 leading-tight">
                                    {selectedPost.title}
                                </h2>
                            )}
                            <p className="text-gray-400 text-sm mt-2">{selectedPost.date}</p>
                        </div>
                        <img
                            src={selectedPost.image}
                            srcSet={selectedPost.imageSrcSet}
                            sizes="(min-width: 768px) 640px, 100vw"
                            width={selectedPost.imageWidth}
                            height={selectedPost.imageHeight}
                            alt={selectedPost.title}
                            className="w-full h-64 object-cover rounded-xl mb-6 shadow-md"
                            loading="lazy"
                            decoding="async"
                        />
                        <div className="prose prose-blue max-w-none">
                            <p className="text-gray-700 leading-relaxed text-lg">
                                {selectedPost.excerpt}
                                <br /><br />
                                ※詳細な内容は公式ブログにて公開しております。そちらもあわせてご覧ください。
                            </p>
                        </div>
                        <div className="mt-8 pt-8 border-t border-gray-100 flex justify-center">
                            <button 
                                onClick={() => setSelectedPost(null)}
                                className="bg-gray-100 hover:bg-gray-200 text-gray-800 font-bold py-3 px-10 rounded-full transition-colors"
                            >
                                閉じる
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </section>
    );
}
