
import React, { useState } from 'react';
import { ChevronDown, CheckCircle, Star, ArrowRight, Menu, X, PlayCircle } from 'lucide-react';

interface HomeProps {
  onNavigate: (view: 'login' | 'register') => void;
}

const Home: React.FC<HomeProps> = ({ onNavigate }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeStep, setActiveStep] = useState<number | null>(0);

  const steps = [
    { title: "Step 1: Create Profile", content: "Sign up in seconds using your phone number or email. Set your language preference to English, Yoruba, Hausa, or Igbo." },
    { title: "Step 2: How does Auto-Save work?", content: "After every job or gig, the app prompts you to save a percentage (e.g., 10% or 20%). It's instant and effortless." },
    { title: "Step 3: What is Target Saving?", content: "Set specific goals like 'New Shop' or 'School Fees'. We help you track progress and celebrate milestones." },
    { title: "Step 4: Group Saving", content: "Join forces with other artisans. Save together for bulk purchases or community projects with transparent tracking." },
  ];

  return (
    <div className="min-h-screen bg-white font-sans text-slate-900">
      {/* Navigation */}
      <nav className="fixed w-full bg-white/90 backdrop-blur-sm z-50 border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold text-xl">S</div>
              <span className="font-bold text-xl text-blue-900">Suresave</span>
            </div>
            
            {/* Desktop Menu */}
            <div className="hidden md:flex items-center space-x-8">
              <a href="#features" className="text-slate-600 hover:text-blue-600 font-medium">Features</a>
              <a href="#how-it-works" className="text-slate-600 hover:text-blue-600 font-medium">How it Works</a>
              <a href="#faq" className="text-slate-600 hover:text-blue-600 font-medium">FAQ</a>
            </div>

            <div className="hidden md:flex items-center space-x-4">
              <button 
                onClick={() => onNavigate('login')}
                className="text-blue-600 font-semibold px-4 py-2 hover:bg-blue-50 rounded-lg transition-colors"
              >
                Login
              </button>
              <button 
                onClick={() => onNavigate('register')}
                className="bg-blue-600 text-white px-6 py-2.5 rounded-lg font-semibold hover:bg-blue-700 transition-colors shadow-lg shadow-blue-200"
              >
                Get Started
              </button>
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden">
              <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-slate-600">
                {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-b border-slate-100 p-4 space-y-4 animate-fade-in">
             <a href="#features" className="block text-slate-600 font-medium py-2" onClick={() => setIsMenuOpen(false)}>Features</a>
             <a href="#how-it-works" className="block text-slate-600 font-medium py-2" onClick={() => setIsMenuOpen(false)}>How it Works</a>
             <div className="pt-4 flex flex-col gap-3">
               <button onClick={() => onNavigate('login')} className="w-full py-3 border border-blue-200 text-blue-600 rounded-xl font-semibold">Login</button>
               <button onClick={() => onNavigate('register')} className="w-full py-3 bg-blue-600 text-white rounded-xl font-semibold">Get Started</button>
             </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-pink-50 text-pink-600 text-sm font-semibold border border-pink-100">
              Finance Solutions for You
            </div>
            <h1 className="text-5xl md:text-6xl font-extrabold text-slate-900 leading-tight">
              Save Smart. <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">Grow Bold</span>
            </h1>
            <p className="text-lg text-slate-600 leading-relaxed max-w-lg">
              Suresave helps artisans, fashion designers and small business owners save effortlessly, track profit and share success.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button 
                onClick={() => onNavigate('register')}
                className="px-8 py-4 bg-blue-600 text-white rounded-xl font-bold text-lg hover:bg-blue-700 transition-all shadow-xl shadow-blue-200 flex items-center justify-center"
              >
                Get Started
              </button>
              <button 
                onClick={() => onNavigate('login')}
                className="px-8 py-4 bg-white text-blue-600 border-2 border-blue-100 rounded-xl font-bold text-lg hover:border-blue-200 transition-all flex items-center justify-center"
              >
                Login
              </button>
            </div>
          </div>
          <div className="relative">
             <div className="absolute -inset-4 bg-gradient-to-tr from-orange-400 to-pink-500 rounded-[2rem] opacity-20 blur-2xl"></div>
             <div className="relative rounded-[2rem] overflow-hidden shadow-2xl border-4 border-white">
                <img 
                  src="data:image/jpeg;base64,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" 
                  alt="Financial Growth" 
                  className="w-full h-auto object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent flex items-end p-8">
                   <div className="flex gap-2">
                      <div className="w-2 h-2 rounded-full bg-white/50"></div>
                      <div className="w-2 h-2 rounded-full bg-white"></div>
                      <div className="w-2 h-2 rounded-full bg-white/50"></div>
                   </div>
                </div>
             </div>
          </div>
        </div>
      </section>

      {/* Why Choose Suresave */}
      <section id="features" className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
           <div className="text-center mb-16">
             <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Why choose <span className="text-blue-600">Suresave</span></h2>
             <p className="text-slate-500">Designed specifically for the ambitious artisan.</p>
           </div>

           <div className="grid md:grid-cols-3 gap-8">
              {/* Feature 1 */}
              <div className="bg-white p-8 rounded-3xl shadow-sm hover:shadow-xl transition-shadow duration-300">
                 <div className="h-48 bg-pink-50 rounded-2xl mb-6 flex items-center justify-center overflow-hidden relative">
                    <img src="https://images.unsplash.com/photo-1556761175-5973dc0f32e7?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80" alt="Autosave" className="object-cover w-full h-full opacity-90" />
                 </div>
                 <h3 className="text-xl font-bold text-slate-900 mb-3">Autosave</h3>
                 <p className="text-slate-500 leading-relaxed mb-4">
                    Save fast. Save smart. Auto-Save helps you stay consistent by moving a portion of every job straight into your savings easily.
                 </p>
              </div>

              {/* Feature 2 */}
              <div className="bg-white p-8 rounded-3xl shadow-sm hover:shadow-xl transition-shadow duration-300">
                 <div className="h-48 bg-yellow-50 rounded-2xl mb-6 flex items-center justify-center overflow-hidden relative">
                    <img src="https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80" alt="Target Saving" className="object-cover w-full h-full opacity-90" />
                 </div>
                 <h3 className="text-xl font-bold text-slate-900 mb-3">Target Saving</h3>
                 <p className="text-slate-500 leading-relaxed mb-4">
                    Create a savings target and watch your progress grow. We keep you motivated with reminders and milestones.
                 </p>
              </div>

               {/* Feature 3 */}
               <div className="bg-white p-8 rounded-3xl shadow-sm hover:shadow-xl transition-shadow duration-300">
                 <div className="h-48 bg-blue-50 rounded-2xl mb-6 flex items-center justify-center overflow-hidden relative">
                    <img src="https://images.unsplash.com/photo-1556740758-90de374c12ad?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80" alt="Group Saving" className="object-cover w-full h-full opacity-90" />
                 </div>
                 <h3 className="text-xl font-bold text-slate-900 mb-3">Group Saving</h3>
                 <p className="text-slate-500 leading-relaxed mb-4">
                    Team up with friends or fellow tailors. Everyone saves at their own pace, and everyone controls their own money.
                 </p>
              </div>
           </div>
           
           <div className="text-center mt-12">
             <button className="text-blue-600 font-semibold hover:text-blue-700 flex items-center justify-center mx-auto">
               see more <ArrowRight size={16} className="ml-1" />
             </button>
           </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
           <div className="text-center mb-16">
             <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">How <span className="text-blue-600">Suresave</span> Works</h2>
             <p className="text-slate-500">Why choose Suresave</p>
           </div>

           <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div className="space-y-4">
                {steps.map((step, index) => (
                  <div key={index} className="border border-slate-200 rounded-xl overflow-hidden">
                    <button 
                      onClick={() => setActiveStep(activeStep === index ? null : index)}
                      className={`w-full flex items-center justify-between p-5 text-left transition-colors ${activeStep === index ? 'bg-slate-50' : 'bg-white hover:bg-slate-50'}`}
                    >
                      <span className="font-bold text-slate-800">{step.title}</span>
                      <ChevronDown size={20} className={`text-slate-400 transition-transform ${activeStep === index ? 'rotate-180' : ''}`} />
                    </button>
                    {activeStep === index && (
                      <div className="p-5 pt-0 bg-slate-50 text-slate-600 leading-relaxed border-t border-slate-100">
                        {step.content}
                      </div>
                    )}
                  </div>
                ))}
                <div className="pt-4">
                   <button className="text-blue-600 font-semibold text-sm">See more</button>
                </div>
              </div>

              <div className="relative">
                 <div className="absolute inset-0 bg-gradient-to-r from-pink-500 to-purple-600 rounded-3xl transform rotate-3 scale-105 opacity-20 blur-lg"></div>
                 <div className="relative rounded-3xl overflow-hidden shadow-2xl h-[400px] group">
                    <img 
                      src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80" 
                      alt="Colorful Flower" 
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 flex items-center justify-center bg-black/20 group-hover:bg-black/10 transition-colors">
                       <button className="w-20 h-20 bg-red-600 rounded-full flex items-center justify-center text-white shadow-lg transform transition-transform hover:scale-110">
                          <PlayCircle size={32} fill="white" />
                       </button>
                    </div>
                 </div>
              </div>
           </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-blue-50">
         <div className="max-w-4xl mx-auto px-4 text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-12">What our users are saying</h2>
            
            <div className="bg-white p-10 rounded-3xl shadow-xl relative">
               <div className="flex justify-center mb-6 text-yellow-400 gap-1">
                  <Star fill="currentColor" size={24} />
                  <Star fill="currentColor" size={24} />
                  <Star fill="currentColor" size={24} />
                  <Star fill="currentColor" size={24} />
                  <Star fill="currentColor" size={24} />
               </div>
               <p className="text-lg text-slate-600 leading-relaxed mb-8 italic">
                  "Joining Suresave was a game changer for my career! The networking opportunities and financial tracking provided by the app made all the difference in expanding my tailoring shop."
               </p>
               <div>
                  <h4 className="font-bold text-slate-900 text-lg">Maria Lopez</h4>
                  <p className="text-slate-500 text-sm">Fashion Designer, Lagos</p>
               </div>
            </div>

            <div className="flex justify-center gap-3 mt-8">
               <div className="w-3 h-3 rounded-full bg-orange-400"></div>
               <div className="w-3 h-3 rounded-full bg-slate-300"></div>
               <div className="w-3 h-3 rounded-full bg-slate-300"></div>
            </div>
         </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-blue-800 text-white text-center">
         <div className="max-w-4xl mx-auto px-4">
            <h2 className="text-3xl md:text-5xl font-bold mb-6">Join Thousand of artisans saving smarter today!</h2>
            <p className="text-blue-100 text-lg mb-10">Start your journey to financial freedom and growth</p>
            <button 
              onClick={() => onNavigate('register')}
              className="bg-white text-blue-900 px-10 py-4 rounded-xl font-bold text-lg hover:bg-blue-50 transition-colors shadow-xl"
            >
               Start Saving
            </button>
         </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-50 py-12 border-t border-slate-200">
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-2 gap-8 items-center mb-12">
               <div>
                  <div className="flex items-center gap-2 mb-4">
                     <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold text-xl">S</div>
                     <span className="font-bold text-xl text-blue-900">Suresave</span>
                  </div>
                  <p className="text-slate-500 max-w-xs">Empowering Nigerian artisans to save smart and grow bold.</p>
               </div>
               <div className="flex flex-col md:flex-row gap-12 md:justify-end">
                  <div>
                     <h4 className="font-bold text-slate-800 mb-4 text-lg">Company</h4>
                     <ul className="space-y-2 text-slate-500">
                        <li><a href="#" className="hover:text-blue-600">About Us</a></li>
                        <li><a href="#" className="hover:text-blue-600">Blog</a></li>
                        <li><a href="#" className="hover:text-blue-600">Careers</a></li>
                     </ul>
                  </div>
                  <div>
                     <h4 className="font-bold text-slate-800 mb-4 text-lg">Support</h4>
                     <ul className="space-y-2 text-slate-500">
                        <li><a href="#" className="hover:text-blue-600">Help Center</a></li>
                        <li><a href="#" className="hover:text-blue-600">Contact Us</a></li>
                        <li><a href="#" className="hover:text-blue-600">FAQ</a></li>
                     </ul>
                  </div>
               </div>
            </div>
            <div className="pt-8 border-t border-slate-200 flex flex-col md:flex-row justify-between items-center text-slate-400 text-sm">
               <div className="flex gap-6 mb-4 md:mb-0">
                  {/* Social Icons placeholders */}
                  <div className="w-6 h-6 bg-slate-300 rounded"></div>
                  <div className="w-6 h-6 bg-slate-300 rounded"></div>
                  <div className="w-6 h-6 bg-slate-300 rounded"></div>
                  <div className="w-6 h-6 bg-slate-300 rounded"></div>
               </div>
               <p>© 2025 Suresave. All rights reserved.</p>
            </div>
         </div>
      </footer>
    </div>
  );
};

export default Home;
