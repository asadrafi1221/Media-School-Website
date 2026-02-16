import React, { useState } from 'react';
import { Plus, Minus } from 'lucide-react';

const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      question: "Is this suitable for beginners?",
      answer: "Absolutely. Phase 1 of our curriculum is dedicated entirely to building your foundation. We assume zero prior knowledge but demand 100% commitment."
    },
    {
      question: "How much time do I need to dedicate?",
      answer: "We recommend a minimum of 5-7 hours per week. The more you put in, the faster you'll see results, but consistency beats intensity."
    },
    {
      question: "What if I don't have a skill yet?",
      answer: "That's exactly why you're here. We help you identify high-income skills that match your personality and provide the roadmap to master them."
    },
    {
      question: "Can I cancel my membership?",
      answer: "Yes, you can cancel anytime from your dashboard. You will retain access until the end of your billing period."
    },
    {
      question: "Is there a refund policy?",
      answer: "We offer a 14-day action-based refund guarantee. If you do the work and don't see value, we'll refund you. No questions asked."
    }
  ];

  return (
    <section className="py-24 bg-[#101010] border-t border-white/5">
      <div className="max-w-[1000px] mx-auto px-6 md:px-12">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-display font-bold text-white mb-4">
            Common <span className="text-[#D1F26D]">Questions</span>
          </h2>
          <p className="text-gray-400">Everything you need to know before joining.</p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <div 
              key={idx} 
              className={`rounded-2xl transition-all duration-300 ${openIndex === idx ? 'bg-[#1A1A1A] border border-[#D1F26D]/30' : 'border border-white/10 hover:border-white/20'}`}
            >
              <button 
                onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
                className="w-full flex items-center justify-between p-6 text-left"
              >
                <span className={`font-bold text-lg ${openIndex === idx ? 'text-white' : 'text-gray-300'}`}>
                  {faq.question}
                </span>
                <div className={`p-2 rounded-full ${openIndex === idx ? 'bg-[#D1F26D] text-black' : 'bg-white/5 text-white'}`}>
                  {openIndex === idx ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                </div>
              </button>
              
              <div className={`overflow-hidden transition-all duration-300 ease-in-out ${openIndex === idx ? 'max-h-40 opacity-100' : 'max-h-0 opacity-0'}`}>
                <p className="p-6 pt-0 text-gray-400 leading-relaxed">
                  {faq.answer}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;