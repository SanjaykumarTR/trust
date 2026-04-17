import React from 'react';
import TestimonialCard from '../components/TestimonialCard';
import { Quote, Play } from 'lucide-react';
import { motion } from 'framer-motion';

const Testimonials = () => {
  const testimonials = [
    {
      name: 'Priya Sharma',
      city: 'Mumbai',
      story: 'The education support program changed my son\'s life. He now dreams of becoming a doctor and we are forever grateful to this trust. They not only provided financial support but also mentorship and guidance.',
      rating: 5,
      image: 'https://randomuser.me/api/portraits/women/44.jpg',
    },
    {
      name: 'Rajesh Kumar',
      city: 'Delhi',
      story: 'During the severe lockdown, the food packets from this trust saved our family. We were struggling to find meals, and then they appeared with groceries and essentials. Truly God\'s messengers.',
      rating: 5,
      image: 'https://randomuser.me/api/portraits/men/32.jpg',
    },
    {
      name: 'Anita Devi',
      city: 'Rajasthan',
      story: 'I was a housewife with no income. The tailoring course I took through their women empowerment program helped me start my own business. Now I earn ₹15,000 per month and am financially independent!',
      rating: 5,
      image: 'https://randomuser.me/api/portraits/women/68.jpg',
    },
    {
      name: 'Mohammed Ansari',
      city: 'Hyderabad',
      story: 'The medical camp in our village provided free check-ups and medicines to 300+ people. My father got his cataract surgery done for free. This trust gives hope to the hopeless.',
      rating: 5,
      image: 'https://randomuser.me/api/portraits/men/75.jpg',
    },
    {
      name: 'Saraswati Ben',
      city: 'Gujarat',
      story: 'After the cyclone destroyed our home, Social Activities Trust rebuilt our house and provided livelihood support. They stood with us through the darkest times. I pray for their success always.',
      rating: 5,
      image: 'https://randomuser.me/api/portraits/women/89.jpg',
    },
    {
      name: 'Kiran Verma',
      city: 'Bangalore',
      story: 'As a volunteer, I\'ve seen the impact up close. The trust\'s transparency is remarkable - they share every expense report. It\'s an honor to serve with them.',
      rating: 5,
      image: 'https://randomuser.me/api/portraits/women/21.jpg',
    },
  ];

  const videoTestimonials = [
    {
      title: 'Child Education Impact Story',
      duration: '3:24',
      thumbnail: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?w=400&q=80',
    },
    {
      title: 'Women Empowerment Success',
      duration: '4:12',
      thumbnail: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=400&q=80',
    },
    {
      title: 'Medical Camp Experience',
      duration: '2:45',
      thumbnail: 'https://images.unsplash.com/photo-1631217868114-2c02f055e616?w=400&q=80',
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Banner */}
      <section className="relative py-32 bg-gradient-to-br from-primary to-primary-dark overflow-hidden">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-7xl font-bold font-heading text-white mb-6">
            Success <span className="text-secondary">Stories</span>
          </h1>
          <p className="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto">
            Real stories of hope, transformation, and gratitude from the communities we serve
          </p>
        </div>
      </section>

      {/* Written Testimonials */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold font-heading text-text mb-4">
              Heartfelt <span className="text-primary">Testimonials</span>
            </h2>
            <p className="text-xl text-gray-600">
              Words from the people whose lives we've touched
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {testimonials.map((testimonial, index) => (
              <TestimonialCard
                key={index}
                name={testimonial.name}
                city={testimonial.city}
                story={testimonial.story}
                rating={testimonial.rating}
                image={testimonial.image}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Video Testimonials */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold font-heading text-text mb-4">
              Video <span className="text-primary">Stories</span>
            </h2>
            <p className="text-xl text-gray-600">
              Watch these inspiring stories from our beneficiaries
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {videoTestimonials.map((video, index) => (
              <motion.div
                key={index}
                whileHover={{ y: -10 }}
                className="bg-gray-50 rounded-2xl overflow-hidden premium-shadow group cursor-pointer"
              >
                <div className="relative">
                  <img
                    src={video.thumbnail}
                    alt={video.title}
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-black/40 flex items-center justify-center group-hover:bg-black/60 transition-colors">
                    <div className="w-16 h-16 bg-secondary/90 rounded-full flex items-center justify-center">
                      <Play className="w-8 h-8 text-black ml-1" fill="black" />
                    </div>
                  </div>
                  <div className="absolute bottom-4 right-4 bg-black/70 text-white px-3 py-1 rounded-full text-sm">
                    {video.duration}
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-lg font-bold font-heading text-text">
                    {video.title}
                  </h3>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Quote Section */}
      <section className="py-20 bg-primary text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Quote className="w-16 h-16 text-secondary mx-auto mb-8" />
          <motion.blockquote
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <p className="text-2xl md:text-3xl font-light leading-relaxed mb-6">
              "No one has ever become poor by giving. The best way to find yourself
              is to lose yourself in the service of others."
            </p>
            <footer className="text-secondary font-semibold">- Anne Frank</footer>
          </motion.blockquote>
        </div>
      </section>

      {/* Submit Your Story */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl premium-shadow p-10 text-center">
            <h2 className="text-3xl font-bold font-heading text-text mb-4">
              Share Your Story
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-8">
              Have you been impacted by our programs? We'd love to hear your story.
              Your experience can inspire others to join our mission.
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => (window.location.href = '/contact')}
              className="btn-primary"
            >
              Submit Your Story
            </motion.button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Testimonials;
