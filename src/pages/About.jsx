import React from 'react';
import { motion } from 'framer-motion';
import { Heart, Shield, Eye, Award, Users, Target, Flag, BookOpen, Handshake } from 'lucide-react';

const About = () => {
  const coreValues = [
    { icon: Shield, title: 'Transparency', description: '100% financial transparency with regular impact reports.' },
    { icon: Heart, title: 'Compassion', description: 'Every action is driven by genuine care and empathy.' },
    { icon: Eye, title: 'Equality', description: 'We believe in equal opportunities for all, regardless of background.' },
    { icon: Award, title: 'Integrity', description: ' upholding the highest ethical standards in all our work.' },
  ];

  const leadership = [
    {
      name: 'Dr. Rajesh Kumar',
      role: 'Founder & Chairman',
      bio: 'Visionary leader with 25+ years in social development. Established the trust to create systemic change.',
      image: 'https://randomuser.me/api/portraits/men/32.jpg',
    },
    {
      name: 'Meera Patel',
      role: 'Executive Director',
      bio: 'Expert in NGO management and community outreach. Oversees day-to-day operations and program implementation.',
      image: 'https://randomuser.me/api/portraits/women/44.jpg',
    },
    {
      name: 'Prof. Amit Sharma',
      role: 'Board Member',
      bio: 'Educationist and social reformer. Guides the educational initiatives and curriculum development.',
      image: 'https://randomuser.me/api/portraits/men/52.jpg',
    },
  ];

  const timeline = [
    { year: '2014', event: 'Trust registered with 5 founding members and initial corpus fund.' },
    { year: '2015', event: 'Launched first Education Support Program benefiting 100 children.' },
    { year: '2016', event: 'Started Food Distribution Program in 5 villages.' },
    { year: '2018', event: 'Organized first Free Medical Camp treating 500+ patients.' },
    { year: '2020', event: 'Expanded operations to 3 new states during COVID relief efforts.' },
    { year: '2022', event: 'Achieved 80G and 12A certifications for tax benefits.' },
    { year: '2024', event: 'Crossed milestone of 50,000 lives impacted.' },
  ];

  const achievements = [
    { stat: '50,000+', label: 'Lives Impacted' },
    { stat: '10+', label: 'States Covered' },
    { stat: '1000+', label: 'Active Volunteers' },
    { stat: '200+', label: 'Events Conducted' },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Banner */}
      <section className="relative py-32 bg-gradient-to-br from-primary to-primary-dark overflow-hidden">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-7xl font-bold font-heading text-white mb-6">
              About <span className="text-secondary">Us</span>
            </h1>
            <p className="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto">
              We are a team of passionate individuals committed to creating positive change
              in society through sustainable development programs.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold font-heading text-text mb-4">Our Story</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              From a small idea to a movement that touches thousands of lives every year
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <img
                src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=800&q=80"
                alt="Our Story"
                className="rounded-2xl premium-shadow w-full"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="space-y-6"
            >
              <p className="text-gray-700 leading-relaxed text-lg">
                Social Activities Trust was founded in 2014 by a group of like-minded
                professionals who wanted to make a tangible difference in society.
              </p>
              <p className="text-gray-700 leading-relaxed">
                What started as a small initiative to support education for 50 children
                has now grown into a multi-program organization impacting over 50,000
                lives across 10+ states.
              </p>
              <p className="text-gray-700 leading-relaxed">
                Our approach focuses on sustainable development - not just providing
                immediate relief, but building long-term capacity within communities.
              </p>
              <div className="flex flex-wrap gap-4 mt-8">
                {achievements.map((item, idx) => (
                  <div key={idx} className="bg-primary/5 px-6 py-3 rounded-lg">
                    <div className="text-2xl font-bold text-primary">{item.stat}</div>
                    <div className="text-sm text-gray-600">{item.label}</div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold font-heading text-text mb-4">Our Core Values</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Principles that guide every decision we make and every action we take
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {coreValues.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white rounded-2xl premium-shadow p-8 text-center hover:shadow-2xl transition-shadow"
              >
                <div className="w-20 h-20 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center mx-auto mb-6">
                  <value.icon className="w-10 h-10 text-white" />
                </div>
                <h3 className="text-xl font-bold font-heading text-text mb-3">{value.title}</h3>
                <p className="text-gray-600">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership Team */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold font-heading text-text mb-4">Our Leadership</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Meet the passionate individuals driving our mission forward
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {leadership.map((person, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-gray-50 rounded-2xl premium-shadow p-8 text-center"
              >
                <div className="w-32 h-32 mx-auto mb-6 rounded-full overflow-hidden border-4 border-secondary">
                  <img src={person.image} alt={person.name} className="w-full h-full object-cover" />
                </div>
                <h3 className="text-xl font-bold font-heading text-text mb-2">{person.name}</h3>
                <p className="text-primary font-semibold mb-4">{person.role}</p>
                <p className="text-gray-600">{person.bio}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 bg-gradient-to-br from-primary/5 to-secondary/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold font-heading text-text mb-4">Our Journey</h2>
            <p className="text-xl text-gray-600">Milestones that mark our growth and impact</p>
          </div>

          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-gradient-to-b from-primary to-secondary"></div>

            {/* Timeline events */}
            <div className="space-y-12">
              {timeline.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                  className={`relative flex items-center ${index % 2 === 0 ? 'justify-start' : 'justify-end'}`}
                >
                  <div className={`w-1/2 ${index % 2 === 0 ? 'text-right pr-12' : 'text-left pl-12'}`}>
                    <div className="bg-white premium-shadow rounded-xl p-6 inline-block">
                      <div className="text-2xl font-bold text-primary mb-2">{item.year}</div>
                      <p className="text-gray-600">{item.event}</p>
                    </div>
                  </div>
                  <div className="absolute left-1/2 transform -translate-x-1/2 w-6 h-6 bg-secondary rounded-full border-4 border-white"></div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold font-heading text-text mb-4">Certifications & Recognition</h2>
            <p className="text-xl text-gray-600">Trusted by donors and recognized by authorities</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              '80G Certification',
              '12A Registration',
              'NGO Darpan',
              'GiveIndia Partner',
              'GuideStar India',
              'Charity Navigator',
            ].map((cert, index) => (
              <motion.div
                key={index}
                whileHover={{ scale: 1.05 }}
                className="bg-gray-50 rounded-xl p-6 text-center border-2 border-dashed border-primary/30"
              >
                <BookOpen className="w-10 h-10 text-primary mx-auto mb-3" />
                <p className="font-semibold text-text">{cert}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
