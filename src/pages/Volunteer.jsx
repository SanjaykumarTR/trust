import React, { useState } from 'react';
import { User, Mail, Phone, MapPin, Clock, Briefcase, Users, BookOpen, HeartPulse, Share2, CheckCircle } from 'lucide-react';
import { motion } from 'framer-motion';

const Volunteer = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    city: '',
    skills: '',
    availability: '',
    role: '',
  });

  const [submitted, setSubmitted] = useState(false);

  const roles = [
    {
      id: 'event',
      icon: Calendar,
      title: 'Event Volunteer',
      description: 'Help organize and manage our charity events, distribution drives, and awareness campaigns.',
    },
    {
      id: 'fundraising',
      icon: HeartPulse,
      title: 'Fundraising Volunteer',
      description: 'Support our fundraising initiatives through campaigns, donor outreach, and grant applications.',
    },
    {
      id: 'teaching',
      icon: BookOpen,
      title: 'Teaching Volunteer',
      description: 'Teach underprivileged children in our education programs, either in-person or online.',
    },
    {
      id: 'medical',
      icon: Users,
      title: 'Medical Camp Volunteer',
      description: 'Assist doctors and nurses during health camps (medical background required).',
    },
    {
      id: 'social',
      icon: Share2,
      title: 'Social Media Volunteer',
      description: 'Help spread awareness through social media, content creation, and digital marketing.',
    },
  ];

  const benefits = [
    'Make a real difference in people\'s lives',
    'Gain valuable experience and skills',
    'Meet like-minded passionate individuals',
    'Receive volunteering certificates',
    'Flexible hours based on your availability',
    'Opportunity to lead initiatives',
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Volunteer Form:', formData);
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="min-h-screen">
      {/* Hero Banner */}
      <section className="relative py-32 bg-gradient-to-br from-primary to-primary-dark overflow-hidden">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-7xl font-bold font-heading text-white mb-6">
            Become a <span className="text-secondary">Volunteer</span>
          </h1>
          <p className="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto">
            Join our family of 1000+ volunteers and be the change you want to see in the world
          </p>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold font-heading text-text mb-4">Why Volunteer With Us?</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Your time and skills can create lasting impact
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {benefits.map((benefit, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="flex items-start space-x-4 bg-gray-50 p-6 rounded-xl"
              >
                <CheckCircle className="w-6 h-6 text-secondary flex-shrink-0 mt-0.5" />
                <span className="text-gray-700 font-medium">{benefit}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Volunteer Roles */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold font-heading text-text mb-4">Volunteer Roles</h2>
            <p className="text-xl text-gray-600">
              Choose a role that matches your skills and passion
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {roles.map((role, index) => {
              const Icon = role.icon;
              return (
                <motion.div
                  key={role.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="bg-white rounded-2xl premium-shadow p-8 hover:shadow-2xl transition-shadow group"
                >
                  <div className="w-16 h-16 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                    <Icon className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-bold font-heading text-text mb-3">
                    {role.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {role.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Registration Form */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-4xl font-bold font-heading text-text mb-6">
                Join Our <span className="text-primary">Volunteer</span> Team
              </h2>
              <p className="text-gray-700 leading-relaxed mb-8">
                Fill out the form and we'll get back to you within 48 hours.
                Together, we can make a real difference in our community.
              </p>

              {submitted && (
                <div className="mb-6 bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-lg flex items-center space-x-2">
                  <CheckCircle className="w-5 h-5" />
                  <span>Registration successful! We'll contact you soon.</span>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-text mb-2">
                      Full Name *
                    </label>
                    <div className="relative">
                      <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                        placeholder="Your full name"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-text mb-2">
                      Email *
                    </label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                        placeholder="your@email.com"
                      />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-text mb-2">
                      Phone *
                    </label>
                    <div className="relative">
                      <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        required
                        className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                        placeholder="+91 98765 43210"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-text mb-2">
                      City *
                    </label>
                    <div className="relative">
                      <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                      <input
                        type="text"
                        name="city"
                        value={formData.city}
                        onChange={handleChange}
                        required
                        className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                        placeholder="Your city"
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-text mb-2">
                    Skills & Experience
                  </label>
                  <textarea
                    name="skills"
                    value={formData.skills}
                    onChange={handleChange}
                    rows="3"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                    placeholder="Describe your skills, experience, and how you'd like to contribute..."
                  ></textarea>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-text mb-2">
                      Availability *
                    </label>
                    <div className="relative">
                      <Clock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                      <select
                        name="availability"
                        value={formData.availability}
                        onChange={handleChange}
                        required
                        className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary bg-white"
                      >
                        <option value="">Select availability</option>
                        <option value="weekdays">Weekdays</option>
                        <option value="weekends">Weekends</option>
                        <option value="flexible">Flexible</option>
                        <option value="occasional">Occasional</option>
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-text mb-2">
                      Preferred Role *
                    </label>
                    <div className="relative">
                      <Briefcase className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                      <select
                        name="role"
                        value={formData.role}
                        onChange={handleChange}
                        required
                        className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary bg-white"
                      >
                        <option value="">Select role</option>
                        {roles.map((role) => (
                          <option key={role.id} value={role.id}>
                            {role.title}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                </div>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  className="w-full btn-primary text-lg py-4"
                >
                  Submit Application
                </motion.button>
              </form>
            </motion.div>

            {/* Right Side - Info */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="bg-gray-50 rounded-2xl p-8 h-fit">
                <h3 className="text-2xl font-bold font-heading text-text mb-6">
                  What to Expect
                </h3>
                <div className="space-y-6">
                  {[
                    {
                      step: '1',
                      title: 'Application Review',
                      desc: 'Our team reviews your application within 48 hours',
                      color: 'bg-primary',
                    },
                    {
                      step: '2',
                      title: 'Orientation Call',
                      desc: 'Short call to discuss your interests and available opportunities',
                      color: 'bg-secondary',
                    },
                    {
                      step: '3',
                      title: 'Training & Onboarding',
                      desc: 'Complete our volunteer orientation program',
                      color: 'bg-accent',
                    },
                    {
                      step: '4',
                      title: 'Start Volunteering',
                      desc: 'Join our team and start making an impact!',
                      color: 'bg-green-500',
                    },
                  ].map((item, idx) => (
                    <div key={idx} className="flex items-start space-x-4">
                      <div className={`w-10 h-10 ${item.color} text-white rounded-full flex items-center justify-center font-bold text-sm flex-shrink-0`}>
                        {item.step}
                      </div>
                      <div>
                        <h4 className="font-semibold text-text mb-1">{item.title}</h4>
                        <p className="text-gray-600 text-sm">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-8 pt-8 border-t border-gray-200">
                  <p className="text-gray-700 mb-4">
                    Have questions? Contact our volunteer coordinator:
                  </p>
                  <div className="flex items-center space-x-3">
                    <Phone className="w-5 h-5 text-primary" />
                    <span className="font-semibold text-text">+91 98765 43210</span>
                  </div>
                  <div className="flex items-center space-x-3 mt-2">
                    <Mail className="w-5 h-5 text-primary" />
                    <span className="font-semibold text-text">volunteer@socialtrust.org</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Volunteer;
