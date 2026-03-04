import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import Portfolio from './components/Portfolio';
import { Mail, Facebook, Linkedin, MessageCircle } from 'lucide-react';
import { useLanguage } from './LanguageContext';

function App() {
  const { t } = useLanguage();

  return (
    <div className="min-h-screen bg-brand-dark selection:bg-brand-primary selection:text-white">
      <Navbar />
      
      <main>
        <Hero />
        <Services />
        
        {/* About Section */}
        <section id="about" className="py-20 bg-brand-dark relative overflow-hidden font-thai scroll-mt-28">
            {/* Background elements */}
            <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-brand-card to-transparent -z-10"></div>
            
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center">
                   <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-4 md:mb-6 leading-snug md:leading-tight">
                    {t.about.title_1}<br className="hidden sm:block" />{t.about.title_2} <span className="text-brand-primary">{t.about.title_3}</span>
                   </h2>
                   <p className="text-gray-400 mb-8 md:mb-10 leading-relaxed text-base md:text-lg max-w-2xl mx-auto px-2">
                     {t.about.description}
                   </p>
                   <div className="flex flex-wrap justify-center gap-6">
                      <div className="bg-brand-card p-6 rounded-xl border border-gray-800 min-w-[160px]">
                        <h4 className="text-4xl font-bold text-brand-secondary mb-2">50+</h4>
                        <p className="text-sm text-gray-400">{t.about.stat_projects}</p>
                      </div>
                      <div className="bg-brand-card p-6 rounded-xl border border-gray-800 min-w-[160px]">
                        <h4 className="text-4xl font-bold text-brand-accent mb-2">100%</h4>
                        <p className="text-sm text-gray-400">{t.about.stat_satisfaction}</p>
                      </div>
                   </div>
              </div>
            </div>
        </section>

        <Portfolio />

        {/* Contact Section */}
        <section id="contact" className="py-20 bg-gradient-to-b from-brand-dark to-black font-thai scroll-mt-28">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-10 md:mb-16">
              <h2 className="text-2xl md:text-4xl font-bold text-white mb-4">{t.contact.header}</h2>
            </div>

            <div className="flex flex-col items-center justify-center">
              {/* Contact Info */}
              <div className="bg-brand-card p-6 md:p-8 rounded-2xl border border-gray-800 w-full max-w-2xl text-center shadow-lg">
                <h3 className="text-xl md:text-2xl font-bold text-white mb-6 md:mb-8">{t.contact.info_title}</h3>
                
                <div className="flex flex-col items-center space-y-6 mb-8">
                  <div className="flex items-center space-x-4 text-gray-300 hover:text-white transition-colors">
                    <div className="bg-gray-800 p-4 rounded-full">
                      <Mail className="w-8 h-8 text-brand-secondary" />
                    </div>
                    <div className="text-left">
                      <p className="text-sm text-gray-500">{t.contact.email_label}</p>
                      <p className="font-medium text-lg md:text-xl">dmaxanantaporn@gmail.com</p>
                    </div>
                  </div>
                </div>

                <div className="pt-8 border-t border-gray-700">
                  <p className="text-white font-medium mb-6">{t.contact.online_label}</p>
                  <div className="flex justify-center space-x-6">
                    <a 
                      href="https://www.facebook.com/DMAX23583/" 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="bg-gray-800 p-4 rounded-full hover:bg-brand-primary text-white transition-all transform hover:scale-110"
                    >
                      <Facebook size={24} />
                    </a>
                    <a 
                      href="http://linkedin.com/in/anantaporn-poungsri-8728ab36b" 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="bg-gray-800 p-4 rounded-full hover:bg-brand-accent text-white transition-all transform hover:scale-110"
                    >
                      <Linkedin size={24} />
                    </a>
                    <a 
                      href="https://line.me/ti/p/Cw0Tr4nAWR" 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="bg-gray-800 p-4 rounded-full hover:bg-[#06C755] text-white transition-all transform hover:scale-110"
                    >
                      <MessageCircle size={24} />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;