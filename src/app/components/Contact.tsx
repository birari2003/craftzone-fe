import { motion } from "motion/react";
import { Mail, Phone, Send, MessageCircle, HelpCircle } from "lucide-react";
import { Seo } from "./Seo";

export function Contact() {
  const faqs = [
    {
      q: "How long do custom resin orders take?",
      a: "Custom pieces typically take 2-4 weeks to complete, as the resin curing process requires multiple layers and adequate time to set perfectly."
    },
    {
      q: "Can I send my own flowers to be preserved?",
      a: "Yes! We specialize in memorial and wedding bouquet preservation. Please contact us immediately after your event for shipping instructions so the flowers remain fresh."
    },
    {
      q: "Do you ship internationally?",
      a: "Currently, we ship all across India. For international orders, please send us a message with your location and we'll calculate a custom shipping rate for you."
    },
    {
      q: "What if my item arrives damaged?",
      a: "We package all our pieces with extreme care. However, if your item is damaged during transit, please email us a photo within 48 hours of delivery and we'll replace it."
    }
  ];

  return (
    <div className="pt-24 pb-20 min-h-screen bg-[#fdf8f4]">
      <Seo
        title="Contact Us | Craftzone"
        description="Have a question about an order, a custom piece, or shipping? Get in touch with the Craftzone team — we're happy to help."
        path="/contact"
      />
      {/* Hero Header */}
      <div className="bg-[#3b2a2a] py-20 px-4 relative overflow-hidden text-center mb-16">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1507290439931-a861b5a38200?w=1600&q=80')] bg-cover bg-center opacity-10"></div>
        <div className="absolute top-0 right-0 w-64 h-64 bg-[#c47e8c] rounded-full blur-[100px] opacity-40"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-[#fdf8f4] rounded-full blur-[100px] opacity-10"></div>
        
        <div className="relative z-10 max-w-3xl mx-auto">
          <p className="text-[#c47e8c] uppercase tracking-[0.2em] font-bold text-sm mb-4">Get in Touch</p>
          <h1 style={{ fontFamily: "'Playfair Display', serif" }} className="text-4xl md:text-6xl text-white mb-6">
            We'd love to hear from you
          </h1>
          <p className="text-white/80 max-w-2xl mx-auto leading-relaxed">
            Whether you have a question about a custom order, need help with delivery, or just want to say hello, our team is ready to answer all your questions.
          </p>
        </div>
      </div>

      <div className="px-4 md:px-8 max-w-7xl mx-auto">
        {/* Contact Methods Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
          <div className="bg-white p-10 rounded-3xl border border-[rgba(180,140,140,0.15)] shadow-sm hover:shadow-md transition-shadow group">
            <div className="w-16 h-16 bg-[#fdf8f4] text-[#c47e8c] rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <Mail size={28} />
            </div>
            <h4 style={{ fontFamily: "'Playfair Display', serif" }} className="text-2xl font-bold text-[#3b2a2a] mb-3">Email Us</h4>
            <p className="text-[#9a7e7e] mb-6">For general inquiries, collaborations, and support. We usually respond within 24 hours.</p>
            <a href="mailto:hello@bloomcraft.com" className="inline-flex items-center gap-2 text-[#c47e8c] font-bold hover:gap-3 transition-all">
              hello@bloomcraft.com <Send size={16} />
            </a>
          </div>

          <div className="bg-white p-10 rounded-3xl border border-[rgba(180,140,140,0.15)] shadow-sm hover:shadow-md transition-shadow group">
            <div className="w-16 h-16 bg-[#fdf8f4] text-[#c47e8c] rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <Phone size={28} />
            </div>
            <h4 style={{ fontFamily: "'Playfair Display', serif" }} className="text-2xl font-bold text-[#3b2a2a] mb-3">Call Us</h4>
            <p className="text-[#9a7e7e] mb-6">Need immediate assistance? Give us a call during our operating hours (Mon-Fri, 9am - 6pm IST).</p>
            <a href="tel:+919876543210" className="inline-flex items-center gap-2 text-[#c47e8c] font-bold hover:gap-3 transition-all">
              +91 98765 43210 <Phone size={16} />
            </a>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          
          {/* Contact Form */}
          <div className="lg:col-span-7 bg-white p-8 md:p-12 rounded-3xl border border-[#c47e8c]/20 shadow-xl relative">
            <div className="absolute -top-6 -right-6 w-20 h-20 bg-[#c47e8c]/10 rounded-full blur-xl"></div>
            
            <div className="flex items-center gap-4 mb-8">
              <div className="p-3 bg-[#fdf8f4] rounded-xl text-[#c47e8c]">
                <MessageCircle size={24} />
              </div>
              <h3 style={{ fontFamily: "'Playfair Display', serif" }} className="text-3xl text-[#3b2a2a]">Send a Message</h3>
            </div>
            
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-bold text-[#9a7e7e] uppercase tracking-wider mb-2">First Name</label>
                  <input type="text" placeholder="Jane" className="w-full px-5 py-4 rounded-2xl bg-[#fdf8f4] border border-[rgba(180,140,140,0.2)] focus:outline-none focus:border-[#c47e8c] focus:bg-white transition-colors" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#9a7e7e] uppercase tracking-wider mb-2">Last Name</label>
                  <input type="text" placeholder="Doe" className="w-full px-5 py-4 rounded-2xl bg-[#fdf8f4] border border-[rgba(180,140,140,0.2)] focus:outline-none focus:border-[#c47e8c] focus:bg-white transition-colors" />
                </div>
              </div>
              
              <div>
                <label className="block text-xs font-bold text-[#9a7e7e] uppercase tracking-wider mb-2">Email Address</label>
                <input type="email" placeholder="jane@example.com" className="w-full px-5 py-4 rounded-2xl bg-[#fdf8f4] border border-[rgba(180,140,140,0.2)] focus:outline-none focus:border-[#c47e8c] focus:bg-white transition-colors" />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#9a7e7e] uppercase tracking-wider mb-2">Subject</label>
                <select className="w-full px-5 py-4 rounded-2xl bg-[#fdf8f4] border border-[rgba(180,140,140,0.2)] focus:outline-none focus:border-[#c47e8c] focus:bg-white transition-colors appearance-none text-[#3b2a2a]">
                  <option>Custom Order Inquiry</option>
                  <option>Order Status</option>
                  <option>Returns & Exchanges</option>
                  <option>General Question</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#9a7e7e] uppercase tracking-wider mb-2">Message</label>
                <textarea placeholder="How can we help you?" rows={6} className="w-full px-5 py-4 rounded-2xl bg-[#fdf8f4] border border-[rgba(180,140,140,0.2)] focus:outline-none focus:border-[#c47e8c] focus:bg-white transition-colors resize-none"></textarea>
              </div>

              <button className="w-full py-5 bg-[#c47e8c] text-white rounded-2xl font-bold text-lg hover:bg-[#b06a7a] transition-all flex items-center justify-center gap-2 shadow-lg shadow-[#c47e8c]/30 group">
                Send Message
                <Send size={20} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </button>
            </form>
          </div>

          {/* FAQs Section */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3 mb-8">
              <HelpCircle className="text-[#c47e8c]" />
              <h3 style={{ fontFamily: "'Playfair Display', serif" }} className="text-3xl text-[#3b2a2a]">Frequently Asked</h3>
            </div>
            
            <div className="space-y-4">
              {faqs.map((faq, idx) => (
                <div key={idx} className="bg-white p-6 rounded-2xl border border-[rgba(180,140,140,0.15)] shadow-sm">
                  <h4 className="font-bold text-[#3b2a2a] text-lg mb-3">{faq.q}</h4>
                  <p className="text-[#9a7e7e] text-sm leading-relaxed">{faq.a}</p>
                </div>
              ))}
            </div>

            <div className="mt-8 p-8 bg-[#3b2a2a] text-white rounded-3xl text-center relative overflow-hidden">
              <div className="absolute -right-10 -bottom-10 w-32 h-32 bg-[#c47e8c] rounded-full blur-2xl opacity-40"></div>
              <h4 style={{ fontFamily: "'Playfair Display', serif" }} className="text-2xl mb-2 relative z-10">Still need help?</h4>
              <p className="text-white/70 text-sm mb-6 relative z-10">We usually reply within a few hours.</p>
              <a href="mailto:support@bloomcraft.com" className="inline-block px-6 py-3 bg-white text-[#3b2a2a] rounded-full font-bold hover:bg-[#fdf8f4] transition-colors relative z-10">
                support@bloomcraft.com
              </a>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
