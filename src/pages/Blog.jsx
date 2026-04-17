import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar, User, ArrowRight, Tag } from 'lucide-react';
import { motion } from 'framer-motion';

const Blog = () => {
  const blogPosts = [
    {
      title: '10 Ways You Can Help Underprivileged Children This Diwali',
      excerpt: 'This festive season, consider bringing light into the lives of children who need it most. From donations to volunteering, here are 10 meaningful ways to make a difference.',
      date: '2026-03-15',
      author: 'Meera Patel',
      category: 'Charity',
      image: 'https://images.unsplash.com/photo-1513581166391-887a96ddeafd?w=800&q=80',
      readTime: '5 min read',
    },
    {
      title: 'Our Medical Camp in Rural Maharashtra: A Report',
      excerpt: 'Detailed report of our recent medical camp that served 500+ patients, provided free medicines, and identified critical cases for further treatment.',
      date: '2026-03-10',
      author: 'Dr. Rajesh Kumar',
      category: 'Health Camps',
      image: 'https://images.unsplash.com/photo-1631217868114-2c02f055e616?w=800&q=80',
      readTime: '8 min read',
    },
    {
      title: 'Meet Our Volunteers: Stories from the Field',
      excerpt: 'Hear directly from our volunteers about their experiences working with us, the challenges they faced, and the joy of making a difference.',
      date: '2026-03-05',
      author: 'Anita Devi',
      category: 'Volunteer Stories',
      image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&q=80',
      readTime: '6 min read',
    },
    {
      title: 'How Your Donations Changed 5 Lives in 2025',
      excerpt: 'A year-end report highlighting specific cases where your contributions transformed lives - from education to medical aid to disaster relief.',
      date: '2026-02-28',
      author: 'Amit Sharma',
      category: 'Impact',
      image: 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=800&q=80',
      readTime: '7 min read',
    },
    {
      title: 'Women Empowerment: From Trainee to Entrepreneur',
      excerpt: 'The inspiring journey of 5 women who completed our tailoring course and now run their own successful businesses.',
      date: '2026-02-20',
      author: 'Priya Sharma',
      category: 'Education',
      image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&q=80',
      readTime: '6 min read',
    },
    {
      title: 'The Power of Monthly Giving: Why It Matters',
      excerpt: 'Regular donations provide predictable funding that helps us plan long-term programs more effectively. Learn about the sustainable impact of monthly donors.',
      date: '2026-02-15',
      author: 'Mohammed Ansari',
      category: 'Donation',
      image: 'https://images.unsplash.com/photo-1593115057322-e94b77572f20?w=800&q=80',
      readTime: '4 min read',
    },
  ];

  const categories = ['All', 'Education', 'Charity', 'Events', 'Health Camps', 'Volunteer Stories', 'Impact', 'Donation'];

  const formatDate = (dateStr) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
  };

  return (
    <div className="min-h-screen">
      {/* Hero Banner */}
      <section className="relative py-32 bg-gradient-to-br from-accent to-blue-400 overflow-hidden">
        <div className="absolute inset-0 bg-black/10"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-7xl font-bold font-heading text-white mb-6">
            Blog & <span className="text-secondary">News</span>
          </h1>
          <p className="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto">
            Stay updated with our latest activities, impact stories, and community news
          </p>
        </div>
      </section>

      {/* Category Filter */}
      <section className="py-8 bg-white sticky top-20 z-30 shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-3">
            {categories.map((cat) => (
              <button
                key={cat}
                className="px-5 py-2 rounded-full bg-gray-100 text-gray-600 hover:bg-primary hover:text-white transition-all"
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Blog Grid */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.map((post, index) => (
              <motion.article
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.05 }}
                className="bg-white rounded-2xl premium-shadow overflow-hidden hover:shadow-2xl transition-shadow duration-300 group"
              >
                {/* Image */}
                <div className="relative overflow-hidden">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-56 object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="bg-secondary text-black text-xs font-bold px-3 py-1 rounded-full">
                      {post.category}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  {/* Meta info */}
                  <div className="flex items-center text-sm text-gray-500 mb-3 space-x-4">
                    <div className="flex items-center">
                      <Calendar className="w-4 h-4 mr-1" />
                      {formatDate(post.date)}
                    </div>
                    <div className="flex items-center">
                      <User className="w-4 h-4 mr-1" />
                      {post.author}
                    </div>
                    <div className="flex items-center">
                      <span>{post.readTime}</span>
                    </div>
                  </div>

                  {/* Title */}
                  <h3 className="text-xl font-bold font-heading text-text mb-3 line-clamp-2 group-hover:text-primary transition-colors">
                    {post.title}
                  </h3>

                  {/* Excerpt */}
                  <p className="text-gray-600 leading-relaxed mb-6 line-clamp-3">
                    {post.excerpt}
                  </p>

                  {/* Read More */}
                  <Link
                    to="#"
                    className="inline-flex items-center space-x-2 text-primary font-semibold hover:text-secondary transition-colors"
                  >
                    <span>Read More</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter CTA */}
      <section className="py-16 bg-primary text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold font-heading mb-4">
            Subscribe to Our Newsletter
          </h2>
          <p className="text-xl text-white/90 max-w-2xl mx-auto mb-8">
            Get the latest updates, stories, and event announcements delivered to your inbox
          </p>
          <div className="flex flex-col sm:flex-row max-w-md mx-auto gap-4">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-6 py-3 rounded-full bg-white/20 border border-white/30 text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-secondary"
            />
            <button className="px-8 py-3 bg-secondary text-black font-semibold rounded-full hover:bg-accent transition-colors">
              Subscribe
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Blog;
