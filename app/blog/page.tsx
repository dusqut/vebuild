import { Metadata } from 'next';
import Link from 'next/link';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import BlogTracking from '../../components/BlogTracking';

export const metadata: Metadata = {
  title: 'Blog | VeBuild - Web Development Insights & Tutorials',
  description: 'Stay updated with the latest web development trends, Three.js tutorials, React tips, and industry insights from VeBuild experts.',
  keywords: [
    'web development blog',
    'Three.js tutorials', 
    'React development tips',
    'WebGL guides',
    'web design trends',
    'development tutorials'
  ],
  openGraph: {
    title: 'VeBuild Blog - Web Development Insights',
    description: 'Expert insights, tutorials, and industry trends in modern web development',
    type: 'website',
  },
};

// Sample blog posts data (in production, this would come from a CMS or database)
const blogPosts = [
  {
    id: 1,
    title: 'Building Immersive 3D Experiences with Three.js',
    excerpt: 'Learn how to create stunning 3D web experiences that engage users and drive conversions.',
    slug: 'building-immersive-3d-experiences-threejs',
    publishDate: '2025-06-01',
    category: 'Three.js',
    readTime: '8 min read',
    featured: true
  },  {
    id: 2,
    title: 'React Performance Optimization: Best Practices for 2025',
    excerpt: 'Discover advanced techniques to optimize React applications for better user experience.',
    slug: 'react-performance-optimization-2025',
    publishDate: '2025-05-28',
    category: 'React',
    readTime: '22 min read',
    featured: false
  },  {
    id: 3,
    title: 'WebGL vs Canvas: Choosing the Right Technology',
    excerpt: 'A comprehensive comparison to help you choose between WebGL and Canvas for your project.',
    slug: 'webgl-vs-canvas-choosing-right-technology',
    publishDate: '2025-05-25',
    category: 'WebGL',
    readTime: '28 min read',
    featured: false
  }
];

export default function BlogPage() {
  return (
    <div className="blog-page">
      <Navbar />
      <BlogTracking 
        title="Blog Listing"
        category="Blog"
      />
      {/* Hero Section */}
      <section className="blog-hero">
        <div className="container">
          <h1>VeBuild Blog</h1>
          <p>Expert insights, tutorials, and trends in modern web development</p>
        </div>
      </section>

      {/* Featured Posts */}
      <section className="featured-posts">
        <div className="container">
          <h2>Featured Articles</h2>
          <div className="featured-grid">
            {blogPosts.filter(post => post.featured).map(post => (
              <article key={post.id} className="featured-post">
                <div className="post-content">
                  <span className="post-category">{post.category}</span>
                  <h3>
                    <Link href={`/blog/${post.slug}`}>
                      {post.title}
                    </Link>
                  </h3>
                  <p>{post.excerpt}</p>
                  <div className="post-meta">
                    <time dateTime={post.publishDate}>
                      {new Date(post.publishDate).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric'
                      })}
                    </time>
                    <span className="read-time">{post.readTime}</span>
                  </div>
                  <Link href={`/blog/${post.slug}`} className="read-more featured-read-more">
                    Read Full Article →
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* All Posts */}
      <section className="all-posts">
        <div className="container">
          <h2>Latest Articles</h2>
          <div className="posts-grid">
            {blogPosts.map(post => (
              <article key={post.id} className="blog-post">
                <div className="post-content">
                  <span className="post-category">{post.category}</span>
                  <h3>
                    <Link href={`/blog/${post.slug}`}>
                      {post.title}
                    </Link>
                  </h3>
                  <p>{post.excerpt}</p>
                  <div className="post-meta">
                    <time dateTime={post.publishDate}>
                      {new Date(post.publishDate).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric'
                      })}
                    </time>
                    <span className="read-time">{post.readTime}</span>
                  </div>
                  <Link href={`/blog/${post.slug}`} className="read-more">
                    Read More →
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Structured Data for Blog */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Blog",
            "name": "VeBuild Blog",
            "description": "Web development insights, tutorials, and industry trends",
            "url": "https://vebuild.com/blog",
            "publisher": {
              "@type": "Organization",
              "name": "VeBuild",
              "url": "https://vebuild.com"
            },
            "blogPost": blogPosts.map(post => ({
              "@type": "BlogPosting",
              "headline": post.title,
              "description": post.excerpt,
              "url": `https://vebuild.com/blog/${post.slug}`,
              "datePublished": post.publishDate,
              "author": {
                "@type": "Organization",
                "name": "VeBuild Team"
              },
              "publisher": {
                "@type": "Organization",
                "name": "VeBuild"
              }
            }))
          })        }}
      />
      <Footer />
    </div>
  );
}
