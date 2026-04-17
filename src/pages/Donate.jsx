import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { CreditCard, Building, DollarSign, Smartphone, CheckCircle, AlertCircle } from 'lucide-react';

const Donate = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    amount: '',
    cause: '',
    paymentMethod: 'upi',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);

  const causes = [
    'General Fund',
    'Child Education',
    'Food Distribution',
    'Medical Camps',
    'Women Empowerment',
    'Disaster Relief',
    'Environment Protection',
  ];

  const presetAmounts = [500, 1000, 2500, 5000, 10000, 25000];

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Donation Form Data:', formData);
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="min-h-screen">
      {/* Hero Banner */}
      <section className="relative py-32 bg-gradient-to-br from-secondary to-accent overflow-hidden">
        <div className="absolute inset-0 bg-black/10"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-7xl font-bold font-heading text-white mb-6">
            Make a <span className="text-black">Donation</span>
          </h1>
          <p className="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto">
            Your contribution, big or small, can transform lives. Donate now and be part of the change.
          </p>
        </div>
      </section>

      {/* Donation Form */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Left Column - Form */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="bg-gray-50 rounded-2xl premium-shadow p-8">
                <h2 className="text-3xl font-bold font-heading text-text mb-8">
                  Donation Form
                </h2>

                {submitted && (
                  <div className="mb-6 bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-lg flex items-center space-x-2">
                    <CheckCircle className="w-5 h-5" />
                    <span>Thank you for your generous donation! We will contact you shortly.</span>
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Full Name */}
                  <div>
                    <label className="block text-sm font-semibold text-text mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      name="fullName"
                      value={formData.fullName}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                      placeholder="Enter your full name"
                    />
                  </div>

                  {/* Email & Phone */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-semibold text-text mb-2">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                        placeholder="your@email.com"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-text mb-2">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                        placeholder="+91 98765 43210"
                      />
                    </div>
                  </div>

                  {/* Donation Amount */}
                  <div>
                    <label className="block text-sm font-semibold text-text mb-2">
                      Donation Amount (INR) *
                    </label>
                    <div className="flex flex-wrap gap-3 mb-3">
                      {presetAmounts.map((amt) => (
                        <button
                          key={amt}
                          type="button"
                          onClick={() => setFormData({ ...formData, amount: amt.toString() })}
                          className={`px-4 py-2 rounded-lg border-2 transition-all ${
                            formData.amount === amt.toString()
                              ? 'border-primary bg-primary/10 text-primary font-semibold'
                              : 'border-gray-200 text-gray-600 hover:border-primary'
                          }`}
                        >
                          ₹{amt.toLocaleString()}
                        </button>
                      ))}
                    </div>
                    <input
                      type="number"
                      name="amount"
                      value={formData.amount}
                      onChange={handleChange}
                      required
                      min="1"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                      placeholder="Or enter custom amount"
                    />
                  </div>

                  {/* Select Cause */}
                  <div>
                    <label className="block text-sm font-semibold text-text mb-2">
                      Select Cause (Optional)
                    </label>
                    <select
                      name="cause"
                      value={formData.cause}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent bg-white"
                    >
                      <option value="">Select a cause</option>
                      {causes.map((cause) => (
                        <option key={cause} value={cause}>
                          {cause}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Payment Method */}
                  <div>
                    <label className="block text-sm font-semibold text-text mb-2">
                      Payment Method *
                    </label>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      <button
                        type="button"
                        onClick={() => setFormData({ ...formData, paymentMethod: 'upi' })}
                        className={`p-4 rounded-lg border-2 transition-all ${
                          formData.paymentMethod === 'upi'
                            ? 'border-primary bg-primary/10'
                            : 'border-gray-200 hover:border-primary'
                        }`}
                      >
                        <Smartphone className="w-6 h-6 mx-auto mb-2 text-primary" />
                        <span className="text-sm font-medium">UPI</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setFormData({ ...formData, paymentMethod: 'card' })}
                        className={`p-4 rounded-lg border-2 transition-all ${
                          formData.paymentMethod === 'card'
                            ? 'border-primary bg-primary/10'
                            : 'border-gray-200 hover:border-primary'
                        }`}
                      >
                        < CreditCard className="w-6 h-6 mx-auto mb-2 text-primary" />
                        <span className="text-sm font-medium">Card</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setFormData({ ...formData, paymentMethod: 'bank' })}
                        className={`p-4 rounded-lg border-2 transition-all ${
                          formData.paymentMethod === 'bank'
                            ? 'border-primary bg-primary/10'
                            : 'border-gray-200 hover:border-primary'
                        }`}
                      >
                        <Building className="w-6 h-6 mx-auto mb-2 text-primary" />
                        <span className="text-sm font-medium">Bank</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setFormData({ ...formData, paymentMethod: 'cash' })}
                        className={`p-4 rounded-lg border-2 transition-all ${
                          formData.paymentMethod === 'cash'
                            ? 'border-primary bg-primary/10'
                            : 'border-gray-200 hover:border-primary'
                        }`}
                      >
                        <DollarSign className="w-6 h-6 mx-auto mb-2 text-primary" />
                        <span className="text-sm font-medium">Cash</span>
                      </button>
                    </div>
                  </div>

                  {/* Message */}
                  <div>
                    <label className="block text-sm font-semibold text-text mb-2">
                      Message (Optional)
                    </label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      rows="4"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                      placeholder="Any special instructions or message..."
                    ></textarea>
                  </div>

                  {/* Submit */}
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    type="submit"
                    className="w-full btn-primary text-lg py-4"
                  >
                    Donate Now
                  </motion.button>
                </form>
              </div>
            </motion.div>

            {/* Right Column - Payment Info */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="space-y-8"
            >
              {/* CTA Card */}
              <div className="bg-gradient-to-br from-primary to-secondary text-white rounded-2xl premium-shadow p-8">
                <h3 className="text-2xl font-bold font-heading mb-4">
                  Why Donate?
                </h3>
                <ul className="space-y-4">
                  {[
                    '100% of your donation goes to programs',
                    'Tax exemption under 80G',
                    'Monthly impact reports',
                    'Direct bank transfer available',
                  ].map((item, idx) => (
                    <li key={idx} className="flex items-start space-x-3">
                      <CheckCircle className="w-5 h-5 text-white mt-0.5 flex-shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* UPI Details */}
              <div className="bg-gray-50 rounded-2xl p-8">
                <h3 className="text-xl font-bold font-heading text-text mb-4">
                  UPI Payment
                </h3>
                <div className="bg-white border border-gray-200 rounded-lg p-4 mb-4 text-center">
                  <p className="text-gray-600 mb-2">Scan to Pay</p>
                  <div className="w-48 h-48 bg-gray-200 mx-auto rounded-lg flex items-center justify-center">
                    {/* QR Code placeholder */}
                    <span className="text-gray-400 text-sm">QR Code</span>
                  </div>
                </div>
                <p className="text-center font-mono text-lg bg-gray-100 px-4 py-2 rounded-lg">
                  socialtrust@upi
                </p>
              </div>

              {/* Bank Details */}
              <div className="bg-gray-50 rounded-2xl p-8">
                <h3 className="text-xl font-bold font-heading text-text mb-4">
                  Bank Transfer
                </h3>
                <div className="space-y-3 text-sm">
                  <div>
                    <span className="font-semibold text-gray-600">Account Name:</span>
                    <p className="font-mono">Social Activities Trust</p>
                  </div>
                  <div>
                    <span className="font-semibold text-gray-600">Account Number:</span>
                    <p className="font-mono">1234567890123456</p>
                  </div>
                  <div>
                    <span className="font-semibold text-gray-600">IFSC Code:</span>
                    <p className="font-mono">SBIN0001234</p>
                  </div>
                  <div>
                    <span className="font-semibold text-gray-600">Bank:</span>
                    <p className="font-mono">State Bank of India</p>
                  </div>
                </div>
              </div>

              {/* Alert */}
              <div className="flex items-start space-x-3 bg-blue-50 p-4 rounded-lg border border-blue-100">
                <AlertCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                <div className="text-sm text-gray-700">
                  <p className="font-semibold mb-1">Important Note</p>
                  <p>
                    For donations above ₹10,000, please contact us for NEFT/RTGS details
                    and to receive your tax exemption certificate.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Donate;
