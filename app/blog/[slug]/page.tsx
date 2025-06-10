import { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import Navbar from '../../../components/Navbar';
import Footer from '../../../components/Footer';

// Sample blog post data (in production, this would come from a CMS)
const blogPosts = {
  'building-immersive-3d-experiences-threejs': {
    title: 'Building Immersive 3D Experiences with Three.js',
    description: 'Learn how to create stunning 3D web experiences that engage users and drive conversions using Three.js and modern web technologies.',
    content: `
      <h2>Introduction to Three.js</h2>
      <p>Three.js has revolutionized how we create 3D experiences on the web. In this comprehensive guide, we'll explore how to build immersive 3D experiences that not only look stunning but also drive user engagement and business results.</p>
      
      <h2>Setting Up Your Three.js Environment</h2>
      <p>Before diving into complex 3D scenes, let's establish a solid foundation...</p>
      
      <h2>Creating Your First 3D Scene</h2>
      <p>Every Three.js application starts with three fundamental components: a scene, a camera, and a renderer...</p>
      
      <h2>Advanced Techniques</h2>
      <p>Once you've mastered the basics, you can explore advanced features like:</p>
      <ul>
        <li>Custom shaders and materials</li>
        <li>Animation and physics</li>
        <li>Performance optimization</li>
        <li>Interactive user controls</li>
      </ul>
      
      <h2>Conclusion</h2>
      <p>Three.js opens up endless possibilities for creating engaging web experiences. Start with the basics and gradually incorporate more advanced features as your skills develop.</p>
    `,
    publishDate: '2025-06-01',
    category: 'Three.js',
    readTime: '8 min read',
    author: 'VeBuild Team',
    tags: ['Three.js', 'WebGL', '3D', 'Web Development']
  }
};

type Props = {
  params: {
    slug: string;
  };
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = blogPosts[params.slug as keyof typeof blogPosts];
  
  if (!post) {
    return {
      title: 'Post Not Found | VeBuild Blog'
    };
  }

  return {
    title: `${post.title} | VeBuild Blog`,
    description: post.description,
    keywords: post.tags,
    authors: [{ name: post.author }],
    openGraph: {
      title: post.title,
      description: post.description,
      type: 'article',
      publishedTime: post.publishDate,
      authors: [post.author],
      tags: post.tags,
    },
    twitter: {
      card: 'summary_large_image',
      title: post.title,
      description: post.description,
    },
    alternates: {
      canonical: `https://vebuild.com/blog/${params.slug}`
    }
  };
}

export default function BlogPost({ params }: Props) {
  const post = blogPosts[params.slug as keyof typeof blogPosts];

  if (!post) {
    notFound();
  }
  return (
    <>
      <Navbar />
      <article className="blog-post-page">
        {/* Article Header */}
        <header className="article-header">
          <div className="container">
            <nav className="breadcrumb">
              <Link href="/">Home</Link>
              <span>/</span>
              <Link href="/blog">Blog</Link>
              <span>/</span>
              <span>{post.title}</span>
            </nav>
          
          <div className="article-meta">
            <span className="category">{post.category}</span>
            <time dateTime={post.publishDate}>
              {new Date(post.publishDate).toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'long',
                day: 'numeric'
              })}
            </time>
            <span className="read-time">{post.readTime}</span>
          </div>
          
          <h1>{post.title}</h1>
          <p className="article-description">{post.description}</p>
        </div>
      </header>

      {/* Article Content */}
      <main className="article-content">
        <div className="container">
          <div 
            className="prose"
            dangerouslySetInnerHTML={{ __html: post.content }}
          />
          
          {/* Tags */}
          <div className="article-tags">
            <h3>Tags:</h3>
            <div className="tags-list">
              {post.tags.map(tag => (
                <span key={tag} className="tag">
                  #{tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </main>

      {/* Related Posts */}
      <section className="related-posts">
        <div className="container">
          <h2>Related Articles</h2>
          <div className="cta-section">
            <p>Ready to transform your web presence?</p>
            <Link href="/contact" className="cta-button">
              Get Started Today
            </Link>
          </div>
        </div>
      </section>

      {/* Article Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Article",
            "headline": post.title,
            "description": post.description,
            "author": {
              "@type": "Organization",
              "name": post.author,
              "url": "https://vebuild.com"
            },
            "publisher": {
              "@type": "Organization",
              "name": "VeBuild",
              "url": "https://vebuild.com",
              "logo": {
                "@type": "ImageObject",
                "url": "https://vebuild.com/logo.png"
              }
            },
            "datePublished": post.publishDate,
            "dateModified": post.publishDate,
            "mainEntityOfPage": {
              "@type": "WebPage",
              "@id": `https://vebuild.com/blog/${params.slug}`
            },
            "keywords": post.tags.join(", "),
            "articleSection": post.category
          })
        }}
      />

      {/* Breadcrumb Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            "itemListElement": [
              {
                "@type": "ListItem",
                "position": 1,
                "name": "Home",
                "item": "https://vebuild.com"
              },
              {
                "@type": "ListItem",
                "position": 2,
                "name": "Blog",
                "item": "https://vebuild.com/blog"
              },
              {
                "@type": "ListItem",
                "position": 3,
                "name": post.title,
                "item": `https://vebuild.com/blog/${params.slug}`
              }
            ]
          })        }}
      />
      <Footer />
    </article>
    </>
  );
}
