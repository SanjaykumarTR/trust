import React, { useState } from 'react';
import EventCard from '../components/EventCard';
import { Calendar, Clock, MapPin, Users, CheckCircle } from 'lucide-react';
import { motion } from 'framer-motion';

const Events = () => {
  const [filter, setFilter] = useState('upcoming');

  const upcomingEvents = [
    {
      title: 'Free Medical Camp 2026',
      date: '2026-05-15',
      location: 'Rural Health Center, Maharashtra',
      description: 'Join us for a free medical camp offering free check-ups, medicines, and consultations to over 500 villagers. Specialist doctors, pharmacists, and volunteers needed.',
      image: 'https://images.unsplash.com/photo-1631217868114-2c02f055e616?w=800&q=80',
    },
    {
      title: 'Education Drive for Children',
      date: '2026-06-10',
      location: 'Community Hall, Mumbai',
      description: 'Distribution of school bags, books, and uniforms to 200+ children from underprivileged families. Volunteers needed for distribution and activities.',
      image: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?w=800&q=80',
    },
    {
      title: 'Women Empowerment Workshop',
      date: '2026-07-20',
      location: 'Trust Training Center, Delhi',
      description: 'A comprehensive workshop on women entrepreneurship, financial literacy, and skill development. Industry experts as speakers.',
      image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&q=80',
    },
    {
      title: 'Food Distribution Drive - Eid Special',
      date: '2026-03-30',
      location: 'Multiple Locations, Mumbai',
      description: 'Special food kit distribution for Eid celebration. Each kit contains rice, dal, oil, sugar, and festive items for 500 families.',
      image: 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=800&q=80',
    },
    {
      title: 'Tree Plantation Campaign',
      date: '2026-08-05',
      location: 'Sanjay Gandhi National Park, Mumbai',
      description: 'Join us in planting 1000+ saplings. Environment experts will guide participants. Certificates and refreshments provided.',
      image: 'https://images.unsplash.com/photo-1564257631407-4deb1f99d992?w=800&q=80',
    },
    {
      title: 'Blood Donation Camp',
      date: '2026-04-15',
      location: 'Trust Campus, Mumbai',
      description: 'Annual blood donation camp in association with local hospitals. Target: 200+ units. Donors get health check-up and certificates.',
      image: 'https://images.unsplash.com/photo-1593115057322-e94b77572f20?w=800&q=80',
    },
  ];

  const pastEvents = [
    {
      title: 'Winter Clothes Distribution 2025',
      date: '2025-12-20',
      location: 'Homeless Shelters, Mumbai',
      description: 'Distributed 5000+ winter clothing items to the needy.',
      image: 'https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?w=800&q=80',
    },
    {
      title: 'Diwali Celebration with Orphans',
      date: '2025-10-30',
      location: 'Orphanage, Thane',
      description: 'Celebrated Diwali with 100+ orphan children with gifts, sweets, and cultural programs.',
      image: 'https://images.unsplash.com/photo-1513581166391-887a96ddeafd?w=800&q=80',
    },
  ];

  const allEvents = filter === 'upcoming' ? upcomingEvents : pastEvents;

  return (
    <div className="min-h-screen">
      {/* Hero Banner */}
      <section className="relative py-32 bg-gradient-to-br from-primary to-primary-dark overflow-hidden">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-7xl font-bold font-heading text-white mb-6">
            Our <span className="text-secondary">Events</span>
          </h1>
          <p className="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto">
            Join us in making a difference through community-driven events and campaigns
          </p>
        </div>
      </section>

      {/* Filter Tabs */}
      <section className="py-10 bg-white sticky top-20 z-30 shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-4">
            <button
              onClick={() => setFilter('upcoming')}
              className={`px-8 py-3 rounded-full font-semibold transition-all ${
                filter === 'upcoming'
                  ? 'bg-primary text-white shadow-lg'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              <Calendar className="w-4 h-4 inline-block mr-2" />
              Upcoming Events
            </button>
            <button
              onClick={() => setFilter('past')}
              className={`px-8 py-3 rounded-full font-semibold transition-all ${
                filter === 'past'
                  ? 'bg-secondary text-black shadow-lg'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              <Clock className="w-4 h-4 inline-block mr-2" />
              Past Events
            </button>
          </div>
        </div>
      </section>

      {/* Events Grid */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {allEvents.length === 0 ? (
            <div className="text-center py-16">
              <Calendar className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-2xl font-bold text-text mb-2">No events scheduled</h3>
              <p className="text-gray-600">Check back soon for upcoming events!</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {allEvents.map((event, index) => (
                <EventCard
                  key={index}
                  title={event.title}
                  date={event.date}
                  location={event.location}
                  description={event.description}
                  image={event.image}
                  onRegister={() => (window.location.href = '/volunteer')}
                />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Event Registration Info */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-br from-primary/10 to-secondary/10 rounded-2xl p-8 md:p-12">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
              <div>
                <h2 className="text-3xl font-bold font-heading text-text mb-4">
                  Want to Participate?
                </h2>
                <p className="text-gray-700 leading-relaxed mb-6">
                  Registration is free for most events. Some events may have a nominal
                  fee to cover material costs. Register early as seats are limited!
                </p>
                <ul className="space-y-3 text-gray-700">
                  {[
                    'Fill out the volunteer/event registration form',
                    'Receive confirmation via email or WhatsApp',
                    'Arrive 15 minutes before the event',
                    'Bring a positive attitude!',
                  ].map((item, idx) => (
                    <li key={idx} className="flex items-start space-x-3">
                      <CheckCircle className="w-5 h-5 text-secondary mt-0.5 flex-shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="text-center">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => (window.location.href = '/volunteer')}
                  className="btn-primary inline-block"
                >
                  Register for Event
                </motion.button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Events;
