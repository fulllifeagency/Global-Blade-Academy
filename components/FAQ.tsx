import React, { useState } from 'react';
import { Plus, Minus } from 'lucide-react';

interface FAQItemProps {
  question: string;
  answer: string;
  isOpen: boolean;
  onClick: () => void;
}

const FAQItem: React.FC<FAQItemProps> = ({ question, answer, isOpen, onClick }) => {
  return (
    <div className="border-b border-slate-200">
      <button 
        className="w-full py-6 flex items-center justify-between text-left hover:text-brand-primary transition-colors"
        onClick={onClick}
      >
        <span className="text-lg md:text-xl font-medium text-brand-dark">{question}</span>
        <span className="ml-4 flex-shrink-0 text-brand-primary">
          {isOpen ? <Minus size={20} /> : <Plus size={20} />}
        </span>
      </button>
      <div className={`overflow-hidden transition-all duration-300 ease-in-out ${isOpen ? 'max-h-48 opacity-100 pb-6' : 'max-h-0 opacity-0'}`}>
        <p className="text-slate-600 leading-relaxed max-w-3xl">
          {answer}
        </p>
      </div>
    </div>
  );
};

const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    { question: "Do I need prior experience for Level 1?", answer: "No prior experience is required for Level 1. It is designed to take you from zero knowledge to field readiness." },
    { question: "Are these certifications GWO recognized?", answer: "Our safety fundamentals align with GWO concepts. We prepare you for global standards in safety and technical execution." },
    { question: "How long does the entire Master Track take?", answer: "The cumulative training time is approximately 50 weeks if taken consecutively, though most technicians progress through levels over several years of field work." },
    { question: "Can companies book private training sessions?", answer: "Yes. We offer dedicated training blocks for service companies looking to train entire crews. Contact us for enterprise pricing." }
  ];

  return (
    <section className="py-24 bg-brand-light">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-16">
          <p className="text-xs font-bold tracking-widest text-slate-500 uppercase mb-2">Support</p>
          <h2 className="font-display text-4xl font-bold text-brand-dark">Questions about our training?</h2>
        </div>

        <div>
          {faqs.map((faq, index) => (
            <FAQItem 
              key={index} 
              question={faq.question} 
              answer={faq.answer} 
              isOpen={openIndex === index}
              onClick={() => setOpenIndex(openIndex === index ? null : index)}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;