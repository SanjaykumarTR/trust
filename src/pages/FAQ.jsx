import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { HelpCircle, Phone, Mail, MessageCircle, ChevronDown, ChevronUp } from 'lucide-react';
import FAQSection from '../components/FAQAccordion';

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const faqs = [
    {
      category: 'Donations',
      questions: [
        {
          question: 'How can I donate to the trust?',
          answer: 'You can donate through multiple methods: UPI (socialtrust@upi), credit/debit cards, bank transfer, or cash donations at our office. We also accept cheque donations. All donations above ₹100 are eligible for tax benefits.',
        },
        {
          question: 'Is my donation tax-free?',
          answer: 'Yes, Social Activities Trust is registered under Section 12A and 80G of the Income Tax Act. You will receive a 80G certificate for tax exemption. Donations above ₹500 are eligible for tax deductions.',
        },
        {
          question: 'How can I get a donation receipt?',
          answer: 'Donation receipts are automatically generated and sent to your email within 24 hours of the transaction. For cash donations, please provide your details at our office or email us at donations@socialtrust.org.',
        },
        {
          question: 'Can I donate in someone\'s memory?',
          answer: 'Yes, we offer tribute/memorial donations. You can make a donation in memory of a loved one and we will send a special acknowledgment to the family. Select "Memorial Donation" on our donation form.',
        },
        {
          question: 'What is the minimum donation amount?',
          answer: 'There is no minimum donation amount. We appreciate contributions of any size. However, tax receipts are issued for donations of ₹100 and above.',
        },
        {
          question: 'Can I donate clothes, food, or other items?',
          answer: 'Yes, we accept in-kind donations like clothes, food items, books, and medicines. Please contact us at donations@socialtrust.org to coordinate pickup or drop-off.',
        },
        {
          question: 'Is it safe to donate online?',
          answer: 'Absolutely. We use secure payment gateways with SSL encryption. We never store your card details. All transactions are protected by industry-standard security protocols.',
        },
      ],
    },
    {
      category: 'Volunteering',
      questions: [
        {
          question: 'How can I join as a volunteer?',
          answer: 'Fill out our volunteer registration form on the Volunteer page. Our team will review your application and contact you within 48 hours for an orientation call. You can also walk in to our office for registration.',
        },
        {
          question: 'What are the age requirements for volunteering?',
          answer: 'Minimum age is 16 years. Volunteers below 18 need parental consent. We also have special programs for student volunteers above 14 years with guardian supervision.',
        },
        {
          question: 'What volunteer opportunities are available?',
          answer: 'We offer various roles: Event Volunteer, Teaching Volunteer, Medical Camp Assistant, Fundraising Volunteer, Social Media Volunteer, Graphic Designer, Content Writer, Data Entry, and Photography/Videography.',
        },
        {
          question: 'Do I need special skills to volunteer?',
          answer: 'Not always. Most roles require just enthusiasm and dedication. However, for specialized roles like teaching, medical assistance, or graphic design, relevant skills and experience are preferred.',
        },
        {
          question: 'Can I volunteer remotely/online?',
          answer: 'Yes! We have remote volunteering opportunities in content writing, social media management, fundraising, data entry, and online tutoring. Select "Remote" in the availability section.',
        },
        {
          question: 'How many hours per week is expected?',
          answer: 'It varies by role - minimum 2-3 hours per week. Some roles like event volunteering may require weekend availability. Flexible timing available for students and working professionals.',
        },
      ],
    },
    {
      category: 'Programs',
      questions: [
        {
          question: 'Where are your programs conducted?',
          answer: 'Our main operations are in Mumbai, Pune, Thane, and Nashik. We also run periodic campaigns in rural Maharashtra, Gujarat, and Rajasthan. Check our Events page for specific locations.',
        },
        {
          question: 'How can I sponsor a child\'s education?',
          answer: 'Visit our Donate page and select "Sponsor a Child" option (₹5,000/month). You\'ll receive the child\'s progress report, photos, and letters quarterly. You can also visit the child with prior coordination.',
        },
        {
          question: 'How do I know where my donation goes?',
          answer: 'We maintain 100% transparency. Donors receive monthly impact reports, program updates, and annual audited financial statements. Our Annual Report is published on the website.',
        },
        {
          question: 'Do you provide medical support outside camps?',
          answer: 'We partner with hospitals for free/subsidized treatments for critical cases identified during camps. Patients are referred to partner hospitals for ongoing care. Emergency medical aid also available.',
        },
        {
          question: 'What is your disaster relief process?',
          answer: 'We maintain rapid response teams. When a disaster strikes, we assess needs, mobilize relief materials, and work with local partners for distribution. Donations for disaster relief are used immediately.',
        },
      ],
    },
    {
      question: 'Are donations refundable?',
      answer: 'Donations are generally non-refundable as funds are utilized immediately for program activities. However, if there is an error in the donation (wrong amount/duplicate), we will refund upon verification within 7 days.',
    },
    {
      question: 'How can I verify the trust is genuine?',
      answer: 'Our registration details: Trust Registration No: MH1234567890, 80G certification, and Darpan ID available on request. Our annual reports are audited by certified CAs and available on the website.',
    },
    {
      question: 'Can I visit your office/centers?',
      answer: 'Yes! We welcome visitors. Please schedule a visit by calling +91 98765 43210 or emailing visit@socialtrust.org. We conduct guided tours every Saturday 10 AM - 12 PM.',
    },
    {
      question: 'Do you provide internship opportunities?',
      answer: 'Yes, we offer internships for college students and fresh graduates in program management, fundraising, content, and social media. Internships are 3-6 months with a certificate and recommendation letter.',
    },
  ];

  const handleClick = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="min-h-screen">
      {/* Hero Banner */}
      <section className="relative py-32 bg-gradient-to-br from-accent to-blue-400 overflow-hidden">
        <div className="absolute inset-0 bg-black/10"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-7xl font-bold font-heading text-white mb-6">
            Frequently Asked <span className="text-secondary">Questions</span>
          </h1>
          <p className="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto">
            Find answers to common questions about our organization, programs, and how to contribute
          </p>
        </div>
      </section>

      {/* FAQ Sections */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Search Placeholder */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-12"
          >
            <div className="relative">
              <HelpCircle className="absolute left-4 top-1/2 -translate-y-1/2 w-6 h-6 text-gray-400" />
              <input
                type="text"
                placeholder="Search for a question..."
                className="w-full pl-12 pr-6 py-4 bg-white border border-gray-200 rounded-2xl shadow-md focus:outline-none focus:ring-2 focus:ring-primary text-lg"
              />
            </div>
          </motion.div>

          {/* Grouped FAQs */}
          {faqs
            .filter((f, fIdx) => f.category)
            .map((group, groupIdx) => (
              <div key={groupIdx} className="mb-12">
                <h2 className="text-2xl font-bold font-heading text-primary mb-6 border-b-2 border-primary pb-2">
                  {group.category}
                </h2>
                <div className="bg-white rounded-2xl premium-shadow p-6">
                  {group.questions.map((faq, idx) => {
                    const absoluteIndex =
                      faqs
                        .slice(0, groupIdx)
                        .reduce((acc, g) => acc + (g.questions?.length || 0), 0) + idx;
                    return (
                      <button
                        key={idx}
                        onClick={() => handleClick(absoluteIndex)}
                        className="w-full text-left"
                      >
                        {faq.question && (
                          <FAQAccordion
                            question={faq.question}
                            answer={faq.answer}
                            isOpen={openIndex === absoluteIndex}
                            onClick={() => {}}
                          />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}

          {/* Non-categorized FAQs */}
          <div className="bg-white rounded-2xl premium-shadow p-6">
            {faqs
              .filter((f) => !f.category)
              .map((faq, idx) => {
                const startIdx = faqs.reduce((acc, g) => acc + (g.questions?.length || 0), 0);
                const absoluteIndex = startIdx + idx;
                return (
                  <button
                    key={idx}
                    onClick={() => handleClick(absoluteIndex)}
                    className="w-full text-left"
                  >
                    <FAQAccordion
                      question={faq.question}
                      answer={faq.answer}
                      isOpen={openIndex === absoluteIndex}
                      onClick={() => {}}
                    />
                  </button>
                );
              })}
          </div>
        </div>
      </section>

      {/* Still Have Questions */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold font-heading text-text mb-4">
            Still Have Questions?
          </h2>
          <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
            Our team is here to help. Reach out to us directly and we'll get back to you within 24 hours.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <a
              href="tel:+919876543210"
              className="flex items-center space-x-3 px-6 py-3 bg-primary text-white rounded-full hover:bg-secondary transition-colors"
            >
              <Phone className="w-5 h-5" />
              <span>Call: +91 98765 43210</span>
            </a>
            <a
              href="mailto:info@socialtrust.org"
              className="flex items-center space-x-3 px-6 py-3 bg-gray-100 text-gray-700 rounded-full hover:bg-primary hover:text-white transition-colors"
            >
              <Mail className="w-5 h-5" />
              <span>Email: info@socialtrust.org</span>
            </a>
            <a
              href="https://wa.me/919876543210"
              className="flex items-center space-x-3 px-6 py-3 bg-green-500 text-white rounded-full hover:bg-green-600 transition-colors"
            >
              <MessageCircle className="w-5 h-5" />
              <span>WhatsApp Chat</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default FAQ;
