import React from 'react';
import { Star, Quote } from 'lucide-react';

const Testimonials: React.FC = () => {
  const reviews = [
    {
      name: "Jordan Lee",
      role: "Designer",
      text: "I went from $0 to $5k/mo in just 3 months. The mindset shift was everything.",
      color: "bg-[#D1F26D]",
      image: "https://i.pravatar.cc/150?img=11"
    },
    {
      name: "Marcus Chen",
      role: "Developer",
      text: "The community is unlike anything else. Real people, real value, no fluff.",
      color: "bg-[#FF90E8]",
      image: "https://i.pravatar.cc/150?img=3"
    },
    {
      name: "Sarah Jones",
      role: "Content Creator",
      text: "Media Valley taught me how to package my skills. Forever grateful.",
      color: "bg-[#23A6F0]",
      image: "https://i.pravatar.cc/150?img=5"
    },
    {
      name: "Alex Rivera",
      role: "Entrepreneur",
      text: "The protocol works if you work it. Simple as that.",
      color: "bg-[#FFE600]",
      image: "https://i.pravatar.cc/150?img=8"
    }
  ];

  return (
    <section className="py-24 bg-[#101010] border-t border-white/5">
      <div className="max-w-[1600px] mx-auto px-6 md:px-12">
        <div className="mb-12">
           <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-2">
             Student <span className="text-[#D1F26D]">Wins</span>
           </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {reviews.map((review, idx) => (
            <div 
              key={idx} 
              className={`${review.color} rounded-[2rem] p-8 flex flex-col justify-between min-h-[300px] view-cursor group transition-transform hover:-translate-y-2`}
            >
              <div className="mb-6">
                <Quote className="w-10 h-10 text-black mb-4 fill-black opacity-20" />
                <p className="text-black font-bold text-xl leading-tight">
                  "{review.text}"
                </p>
              </div>

              <div className="flex items-center gap-4 border-t border-black/10 pt-4">
                 <div className="w-12 h-12 rounded-full border-2 border-black overflow-hidden bg-white">
                   <img src={review.image} alt={review.name} className="w-full h-full object-cover" />
                 </div>
                 <div>
                   <h4 className="font-bold text-black text-sm uppercase">{review.name}</h4>
                   <p className="text-black/60 text-xs font-bold">{review.role}</p>
                 </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;