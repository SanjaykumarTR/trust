import React from 'react';
import HeroSection from '../components/HeroSection';
import CauseCard from '../components/CauseCard';
import EventCard from '../components/EventCard';
import DonationCard from '../components/DonationCard';
import TestimonialCard from '../components/TestimonialCard';
import FAQSection from '../components/FAQAccordion';
import StatsCounter from '../components/StatsCounter';
import { ScrollToTop, FloatingButtons } from '../components/FloatingButtons';
import {
  GraduationCap,
  Utensils,
  Stethoscope,
  Users,
  Shield,
  Leaf,
  HeartHandshake,
  Calendar,
  MapPin,
} from 'lucide-react';
import { motion } from 'framer-motion';

const Home = () => {
  // Causes data
  const causes = [
    {
      icon: GraduationCap,
      title: 'Child Education Support',
      description: 'Provide quality education, books, uniforms, and school fees for underprivileged children to build a brighter future.',
      raised: 125000,
      goal: 200000,
    },
    {
      icon: Utensils,
      title: 'Food Distribution Program',
      description: 'Distribute nutritious meals and food packets to families in need, ensuring no one sleeps hungry.',
      raised: 180000,
      goal: 300000,
    },
    {
      icon: Stethoscope,
      title: 'Medical & Health Camps',
      description: 'Organize free health check-ups, medicine distribution, and medical camps in rural areas.',
      raised: 95000,
      goal: 150000,
    },
    {
      icon: Users,
      title: 'Women Empowerment',
      description: 'Skill development, vocational training, and microfinance support for women entrepreneurs.',
      raised: 75000,
      goal: 120000,
    },
    {
      icon: Shield,
      title: 'Disaster Relief Support',
      description: 'Immediate relief and rehabilitation for communities affected by natural calamities.',
      raised: 220000,
      goal: 500000,
    },
    {
      icon: Leaf,
      title: 'Environment Protection',
      description: 'Tree plantation drives, plastic-free campaigns, and sustainable development initiatives.',
      raised: 45000,
      goal: 80000,
    },
  ];

  // Events data
  const events = [
    {
      title: 'Free Medical Camp 2026',
      date: '2026-05-15',
      location: 'Rural Health Center, Maharashtra',
      description: 'Join us for a free medical camp offering free check-ups, medicines, and consultations to over 500 villagers.',
      image: 'https://images.unsplash.com/photo-1631217868114-2c02f055e616?w=800&q=80',
    },
    {
      title: 'Education Drive for Children',
      date: '2026-06-10',
      location: 'Community Hall, Mumbai',
      description: 'Distribution of school bags, books, and uniforms to 200+ children from underprivileged families.',
      image: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?w=800&q=80',
    },
    {
      title: 'Women Empowerment Workshop',
      date: '2026-07-20',
      location: 'Trust Training Center, Delhi',
      description: 'A comprehensive workshop on women entrepreneurship, financial literacy, and skill development.',
      image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&q=80',
    },
  ];

  // Donation plans
  const donationPlans = [
    {
      icon: Utensils,
      title: 'Basic Donation',
      amount: 500,
      description: 'Provides nutritious meals for a family of 4 for one week. Your small contribution can make a big difference.',
      color: 'primary',
    },
    {
      icon: GraduationCap,
      title: 'Education Support',
      amount: 1500,
      description: 'Supplies books, notebooks, and learning materials for one child for an entire academic year.',
      color: 'secondary',
    },
    {
      icon: Stethoscope,
      title: 'Medical Support',
      amount: 3000,
      description: 'Helps cover medical camp costs, medicines, and healthcare for 10 elderly or low-income patients.',
      color: 'accent',
    },
    {
      icon: HeartHandshake,
      title: 'Sponsor a Child',
      amount: 5000,
      description: 'Provides complete monthly support for a child including education, nutrition, and healthcare.',
      color: 'green',
    },
  ];

  // Testimonials
  const testimonials = [
    {
      name: 'Priya Sharma',
      city: 'Mumbai',
      story: 'The education support program changed my son\'s life. He now dreams of becoming a doctor and we are forever grateful to this trust.',
      rating: 5,
      image: 'https://randomuser.me/api/portraits/women/44.jpg',
    },
    {
      name: 'Rajesh Kumar',
      city: 'Delhi',
      story: 'During the lockdown, the food packets from this trust saved our family. They truly walk the talk when it comes to helping people.',
      rating: 5,
      image: 'https://randomuser.me/api/portraits/men/32.jpg',
    },
    {
      name: 'Anita Devi',
      city: 'Rajasthan',
      story: 'The tailoring course I took through their women empowerment program helped me start my own business. Now I am financially independent!',
      rating: 5,
      image: 'https://randomuser.me/api/portraits/women/68.jpg',
    },
    {
      name: 'Mohammed Ansari',
      city: 'Hyderabad',
      story: 'The medical camp in our village provided free check-ups and medicines to 300+ people. God bless this noble organization.',
      rating: 5,
      image: 'https://randomuser.me/api/portraits/men/75.jpg',
    },
  ];

  // FAQ data
  const faqs = [
    {
      question: 'How can I donate to the trust?',
      answer: 'You can donate through our website using UPI, Credit/Debit cards, or bank transfer. We also accept cheque donations. All donations are eligible for tax benefits under Section 80G.',
    },
    {
      question: 'Is my donation tax-free?',
      answer: 'Yes, Social Activities Trust is registered under Section 12A and 80G of the Income Tax Act. You will receive a tax exemption certificate for your donations.',
    },
    {
      question: 'How can I volunteer with your organization?',
      answer: 'You can register as a volunteer through our Volunteer page. We welcome individuals with various skills - teaching, event management, medical, fundraising, and more.',
    },
    {
      question: 'Where does the money go?',
      answer: 'We maintain 100% transparency. 85% of donations go directly to program activities, 10% to admin, and 5% to fundraising. Our annual reports are available on the website.',
    },
    {
      question: 'Do you provide donation receipts?',
      answer: 'Yes, we provide instant donation receipts via email for all contributions above ₹100. These receipts are valid for tax exemption claims.',
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <HeroSection />

      {/* Impact Stats */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold font-heading text-text mb-4">
              Our <span className="text-primary">Impact</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Numbers that reflect our commitment and the lives we've touched together
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center"
            >
              <StatsCounter endValue={10} suffix="+" />
              <p className="text-gray-600 mt-2 text-lg">Years of Service</p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-center"
            >
              <StatsCounter endValue={50000} />
              <p className="text-gray-600 mt-2 text-lg">People Supported</p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-center"
            >
              <StatsCounter endValue={200} suffix="+" />
              <p className="text-gray-600 mt-2 text-lg">Charity Events</p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-center"
            >
              <StatsCounter endValue={1000} suffix="+" />
              <p className="text-gray-600 mt-2 text-lg">Volunteers</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Causes Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold font-heading text-text mb-4">
              Our <span className="text-primary">Causes</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Empowering communities through targeted programs that address real needs
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {causes.map((cause, index) => (
              <CauseCard
                key={index}
                icon={cause.icon}
                title={cause.title}
                description={cause.description}
                raised={cause.raised}
                goal={cause.goal}
                onDonate={() => window.location.href = '/donate'}
              />
            ))}
          </div>
        </div>
      </section>

      {/* About Preview */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Image */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-3xl transform rotate-3"></div>
              <img
                src="https://images.unsplash.com/photo-1593115057322-e94b77572f20?w=800&q=80"
                alt="About Us"
                className="relative rounded-2xl premium-shadow w-full object-cover"
              />
            </motion.div>

            {/* Content */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-4xl md:text-5xl font-bold font-heading text-text mb-6">
                About <span className="text-primary">Social Activities Trust</span>
              </h2>
              
              <div className="space-y-4 text-gray-600 leading-relaxed mb-8">
                <p>
                  Founded in 2014, Social Activities Trust is a registered non-profit organization
                  dedicated to transforming lives through sustainable community development programs.
                </p>
                <p>
                  Our mission is to create a society where every individual has access to basic
                  necessities - education, healthcare, nutrition, and opportunities for growth.
                </p>
                <p>
                  From humble beginnings with just 5 volunteers, we have grown to a network of
                  1000+ volunteers impacting over 50,000 lives across multiple states.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-6 mb-8">
                <div>
                  <h4 className="font-bold text-primary mb-2">Our Mission</h4>
                  <p className="text-gray-600 text-sm">
                    To empower underprivileged communities through comprehensive development
                    programs that address education, health, and economic needs.
                  </p>
                </div>
                <div>
                  <h4 className="font-bold text-primary mb-2">Our Vision</h4>
                  <p className="text-gray-600 text-sm">
                    A world where every person lives with dignity, has equal opportunities,
                    and can realize their full potential.
                  </p>
                </div>
              </div>

              <button className="btn-primary">
                Learn More About Us
              </button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Events Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold font-heading text-text mb-4">
                Upcoming <span className="text-primary">Events</span>
              </h2>
              <p className="text-xl text-gray-600">
                Join us in making a difference through our community events
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {events.map((event, index) => (
              <EventCard
                key={index}
                title={event.title}
                date={event.date}
                location={event.location}
                description={event.description}
                image={event.image}
                onRegister={() => window.location.href = '/events'}
              />
            ))}
          </div>

          <div className="text-center mt-12">
            <button
              onClick={() => window.location.href = '/events'}
              className="btn-outline"
            >
              View All Events
            </button>
          </div>
        </div>
      </section>

      {/* Donation Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold font-heading text-text mb-4">
              Support <span className="text-primary">Our Causes</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Every contribution, no matter the size, creates a meaningful impact
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {donationPlans.map((plan, index) => (
              <DonationCard
                key={index}
                icon={plan.icon}
                title={plan.title}
                amount={plan.amount}
                description={plan.description}
                color={plan.color}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold font-heading text-text mb-4">
              Heartwarming <span className="text-primary">Stories</span>
            </h2>
            <p className="text-xl text-gray-600">
              Real stories from people whose lives have been transformed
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

          <div className="text-center mt-12">
            <button
              onClick={() => window.location.href = '/testimonials'}
              className="btn-outline"
            >
              More Stories
            </button>
          </div>
        </div>
      </section>

      {/* Volunteer CTA */}
      <section className="py-20 gradient-primary relative overflow-hidden">
        <div className="absolute inset-0 bg-black/10"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-6xl font-bold font-heading text-white mb-6">
              Become a <span className="text-secondary">Volunteer</span>
            </h2>
            <p className="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto mb-10">
              Join our team of 1000+ passionate individuals and make a direct impact
              in your community. Your time and skills can change lives.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button
                onClick={() => window.location.href = '/volunteer'}
                className="btn-secondary text-lg px-10 py-4 shadow-2xl"
              >
                Join as Volunteer
              </button>
              <button
                onClick={() => window.location.href = '/about'}
                className="btn-outline border-white text-white hover:bg-white hover:text-primary px-10 py-4"
              >
                Learn More
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* FAQ Preview */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold font-heading text-text mb-4">
              Frequently Asked <span className="text-primary">Questions</span>
            </h2>
            <p className="text-xl text-gray-600">
              Everything you need to know about our organization
            </p>
          </div>

          <div className="bg-gray-50 rounded-2xl p-6 md:p-10">
            <FAQSection faqs={faqs} />
          </div>

          <div className="text-center mt-10">
            <button
              onClick={() => window.location.href = '/faq'}
              className="btn-primary"
            >
              View All FAQs
            </button>
          </div>
        </div>
      </section>

      {/* Scroll To Top and Floating Buttons */}
      <ScrollToTop />
      <FloatingButtons />
    </div>
  );
};

export default Home;
