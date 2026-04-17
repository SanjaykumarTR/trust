import React, { useState } from 'react';
import CauseCard from '../components/CauseCard';
import { Search, Filter } from 'lucide-react';
import {
  GraduationCap,
  Utensils,
  Stethoscope,
  Users,
  Shield,
  Leaf,
  HeartHandshake,
  Tractor,
} from 'lucide-react';

const Causes = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = [
    { id: 'all', label: 'All Programs', icon: null },
    { id: 'education', label: 'Education', icon: GraduationCap },
    { id: 'food', label: 'Food', icon: Utensils },
    { id: 'medical', label: 'Medical', icon: Stethoscope },
    { id: 'women', label: 'Women', icon: Users },
    { id: 'disaster', label: 'Disaster', icon: Shield },
    { id: 'environment', label: 'Environment', icon: Leaf },
  ];

  const causes = [
    {
      icon: GraduationCap,
      title: 'Child Education Support',
      description: 'Providing free education, school supplies, uniforms, and tuition to underprivileged children. Our scholarship programs ensure no child misses out on learning due to financial constraints.',
      raised: 125000,
      goal: 200000,
      category: 'education',
    },
    {
      icon: Utensils,
      title: 'Food Distribution Program',
      description: 'Daily distribution of nutritious meals to the homeless and weekly food kits to families in need. Partnering with local kitchens and volunteers to combat hunger.',
      raised: 180000,
      goal: 300000,
      category: 'food',
    },
    {
      icon: Stethoscope,
      title: 'Medical & Health Camps',
      description: 'Free health check-ups, dental camps, eye check-ups, and medicine distribution in rural and urban slum areas. We also organize blood donation drives.',
      raised: 95000,
      goal: 150000,
      category: 'medical',
    },
    {
      icon: Users,
      title: 'Women Empowerment',
      description: 'Skill development programs including tailoring, beauty training, digital literacy, and entrepreneurship workshops. Micro-finance support for women-led businesses.',
      raised: 75000,
      goal: 120000,
      category: 'women',
    },
    {
      icon: Shield,
      title: 'Disaster Relief Support',
      description: 'Immediate relief during floods, earthquakes, and cyclones. Providing food, water, shelter kits, and rebuilding support for affected communities.',
      raised: 220000,
      goal: 500000,
      category: 'disaster',
    },
    {
      icon: Leaf,
      title: 'Environment Protection',
      description: 'Tree plantation drives, plastic-free campaigns, water conservation, and promoting renewable energy. Engaging youth in environmental stewardship.',
      raised: 45000,
      goal: 80000,
      category: 'environment',
    },
    {
      icon: HeartHandshake,
      title: 'Senior Citizen Care',
      description: 'Providing free medical check-ups, food packets, and companionship to elderly living alone. Old age home support and caregiver training programs.',
      raised: 35000,
      goal: 60000,
      category: 'all',
    },
    {
      icon: Tractor,
      title: 'Farmers Assistance',
      description: 'Supporting small farmers with organic farming techniques, equipment rental, and market linkages. Promoting sustainable agriculture practices.',
      raised: 42000,
      goal: 80000,
      category: 'all',
    },
  ];

  const filteredCauses =
    selectedCategory === 'all'
      ? causes
      : causes.filter((cause) => cause.category === selectedCategory || cause.category === 'all');

  return (
    <div className="min-h-screen">
      {/* Hero Banner */}
      <section className="relative py-32 bg-gradient-to-br from-primary to-primary-dark overflow-hidden">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-7xl font-bold font-heading text-white mb-6">
            Our <span className="text-secondary">Causes</span>
          </h1>
          <p className="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto">
            Comprehensive programs addressing education, health, hunger, and community development
          </p>
        </div>
      </section>

      {/* Filters */}
      <section className="py-8 bg-white sticky top-20 z-30 shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center space-x-2">
              <Filter className="w-5 h-5 text-primary" />
              <span className="font-semibold text-text">Filter by:</span>
            </div>
            <div className="flex flex-wrap gap-3">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-5 py-2 rounded-full transition-all duration-300 ${
                    selectedCategory === cat.id
                      ? 'bg-primary text-white shadow-lg'
                      : 'bg-gray-100 text-gray-600 hover:bg-primary/10'
                  }`}
                >
                  {cat.icon && <cat.icon className="w-4 h-4 inline-block mr-1" />}
                  {cat.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Causes Grid */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {filteredCauses.map((cause, index) => (
              <CauseCard
                key={index}
                icon={cause.icon}
                title={cause.title}
                description={cause.description}
                raised={cause.raised}
                goal={cause.goal}
                onDonate={() => (window.location.href = '/donate')}
              />
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold font-heading text-text mb-4">
            Want to Support a Specific Cause?
          </h2>
          <p className="text-lg text-gray-600 mb-8">
            Contact us to learn about customized donation opportunities
          </p>
          <button
            onClick={() => (window.location.href = '/contact')}
            className="btn-primary"
          >
            Get in Touch
          </button>
        </div>
      </section>
    </div>
  );
};

export default Causes;
