import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Stats from '@/components/Stats';
import Testimonials from '@/components/Testimonials';
import Process from '@/components/Process';
import CTASection from '@/components/CTASection';
import { ShieldCheck, Lightbulb, Home, Wrench, ArrowRight, Users } from 'lucide-react';
import Link from 'next/link';

export default function HomePage() {
  return (
    <main className="min-h-screen bg-gray-50 overflow-x-hidden">
      <Navbar />
      
      {/* HERO SECTION */}
      <section id="acasa" className="relative pt-32 pb-20 md:pt-48 md:pb-32 bg-slate-900 text-white overflow-hidden">
        {/* Abstract Background */}
        <div className="absolute inset-0 z-0 opacity-20">
            <div className="absolute top-0 right-0 w-1/2 h-full bg-blue-600 blur-[120px] rounded-full translate-x-1/3 -translate-y-1/4"></div>
            <div className="absolute bottom-0 left-0 w-1/3 h-2/3 bg-indigo-600 blur-[100px] rounded-full -translate-x-1/4 translate-y-1/4"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-blue-900/50 border border-blue-700/50 text-blue-200 text-sm font-medium mb-8 backdrop-blur-sm">
            <span className="w-2 h-2 rounded-full bg-green-400 mr-2 animate-pulse"></span>
            Disponibili pentru intervenții rapide
          </div>
          <h1 className="text-5xl md:text-7xl font-bold mb-8 tracking-tight leading-tight">
            Instalații Electrice <br className="hidden md:block"/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-400">
              Premium & Siguranță
            </span>
          </h1>
          <p className="text-xl md:text-2xl text-slate-300 mb-10 max-w-3xl mx-auto leading-relaxed font-light">
            Experți autorizați în instalații electrice civile. 
            Transformăm locuința ta într-un spațiu sigur și inteligent, cu garanția calității.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4 md:gap-6">
            <Link href="#contact" className="px-8 py-4 bg-blue-600 hover:bg-blue-500 rounded-lg text-lg font-bold transition shadow-lg shadow-blue-900/20 flex items-center justify-center group">
              Cere Ofertă Gratuită
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link href="#servicii" className="px-8 py-4 bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-lg text-lg font-bold transition flex items-center justify-center">
              Vezi Serviciile
            </Link>
          </div>
        </div>
      </section>

      <Stats />

      {/* SERVICII */}
      <section id="servicii" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 max-w-3xl mx-auto">
            <h2 className="text-base text-blue-600 font-semibold tracking-wide uppercase">Servicii Profesionale</h2>
            <p className="mt-2 text-4xl font-extrabold text-gray-900 tracking-tight sm:text-5xl">
              Soluții complete pentru locuința ta
            </p>
            <p className="mt-4 text-xl text-gray-500">
              De la simple reparații până la sisteme complexe smart home, acoperim toată gama de servicii electrice.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {/* Card 1 */}
            <div className="group bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 hover:border-blue-100 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-blue-50 rounded-bl-full -mr-16 -mt-16 transition-all group-hover:bg-blue-100"></div>
              <div className="bg-blue-100 w-14 h-14 rounded-xl flex items-center justify-center text-blue-600 mb-6 relative z-10 group-hover:scale-110 transition-transform">
                <Home className="h-7 w-7" />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-gray-900">Instalații Noi</h3>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Proiectare și execuție completă pentru case și apartamente noi. Circuite dedicate, tablouri moderne și respectarea strictă a normativului I7.
              </p>
              <ul className="space-y-2 mb-6 text-sm text-gray-500">
                <li className="flex items-center"><span className="w-1.5 h-1.5 bg-blue-500 rounded-full mr-2"></span>Cablare structurată</li>
                <li className="flex items-center"><span className="w-1.5 h-1.5 bg-blue-500 rounded-full mr-2"></span>Împământare & Paratrăsnet</li>
                <li className="flex items-center"><span className="w-1.5 h-1.5 bg-blue-500 rounded-full mr-2"></span>Branșamente electrice</li>
              </ul>
            </div>

             {/* Card 2 */}
             <div className="group bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 hover:border-orange-100 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-orange-50 rounded-bl-full -mr-16 -mt-16 transition-all group-hover:bg-orange-100"></div>
              <div className="bg-orange-100 w-14 h-14 rounded-xl flex items-center justify-center text-orange-600 mb-6 relative z-10 group-hover:scale-110 transition-transform">
                <Wrench className="h-7 w-7" />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-gray-900">Reparații & Urgențe</h3>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Diagnostigare rapidă și remedierea defecțiunilor. Modernizarea tablourilor vechi cu siguranțe automate pentru protecția familiei tale.
              </p>
               <ul className="space-y-2 mb-6 text-sm text-gray-500">
                <li className="flex items-center"><span className="w-1.5 h-1.5 bg-orange-500 rounded-full mr-2"></span>Schimbare tablou electric</li>
                <li className="flex items-center"><span className="w-1.5 h-1.5 bg-orange-500 rounded-full mr-2"></span>Montaj prize & întrerupătoare</li>
                <li className="flex items-center"><span className="w-1.5 h-1.5 bg-orange-500 rounded-full mr-2"></span>Depanare circuite arse</li>
              </ul>
            </div>

             {/* Card 3 */}
             <div className="group bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 hover:border-yellow-100 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-yellow-50 rounded-bl-full -mr-16 -mt-16 transition-all group-hover:bg-yellow-100"></div>
              <div className="bg-yellow-100 w-14 h-14 rounded-xl flex items-center justify-center text-yellow-600 mb-6 relative z-10 group-hover:scale-110 transition-transform">
                <Lightbulb className="h-7 w-7" />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-gray-900">Smart Home & LED</h3>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Transformă casa într-o locuință inteligentă. Controlul luminilor și al prizelor de pe telefon, scenarii automate și economie de energie.
              </p>
               <ul className="space-y-2 mb-6 text-sm text-gray-500">
                <li className="flex items-center"><span className="w-1.5 h-1.5 bg-yellow-500 rounded-full mr-2"></span>Benzi LED & Profile</li>
                <li className="flex items-center"><span className="w-1.5 h-1.5 bg-yellow-500 rounded-full mr-2"></span>Întrerupătoare Touch/WiFi</li>
                <li className="flex items-center"><span className="w-1.5 h-1.5 bg-yellow-500 rounded-full mr-2"></span>Senzori de prezență</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <Process />
      
      {/* DE CE NOI */}
      <section className="bg-slate-50 py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">Standarde ridicate de siguranță și calitate</h2>
              <p className="text-lg text-gray-600 mb-8">
                Nu facem compromisuri când vine vorba de siguranța ta. Folosim doar materiale certificate și echipamente de ultimă generație pentru a garanta o lucrare durabilă.
              </p>
              
              <div className="space-y-6">
                <div className="flex">
                  <div className="flex-shrink-0">
                    <div className="flex items-center justify-center h-12 w-12 rounded-md bg-blue-600 text-white">
                      <ShieldCheck className="h-6 w-6" />
                    </div>
                  </div>
                  <div className="ml-4">
                    <h4 className="text-lg font-bold text-gray-900">Garanție Extinsă</h4>
                    <p className="mt-1 text-gray-600">Oferim garanție scrisă pentru manoperă și materiale. Stai liniștit știind că lucrarea este asigurată.</p>
                  </div>
                </div>

                 <div className="flex">
                  <div className="flex-shrink-0">
                    <div className="flex items-center justify-center h-12 w-12 rounded-md bg-blue-600 text-white">
                      <Users className="h-6 w-6" /> {/* Note: Assuming Users is imported, if not I will replace it or import it */}
                    </div>
                  </div>
                  <div className="ml-4">
                    <h4 className="text-lg font-bold text-gray-900">Personal Calificat</h4>
                    <p className="mt-1 text-gray-600">Echipa noastră participă constant la cursuri de perfecționare pentru a fi la curent cu noile tehnologii.</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="relative">
                <div className="absolute -inset-4 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl opacity-20 blur-lg rotate-2"></div>
                <div className="relative bg-white p-8 rounded-2xl shadow-xl border border-gray-100">
                   {/* Placeholder for an image or graphic */}
                   <div className="aspect-video bg-gray-100 rounded-lg flex items-center justify-center text-gray-400 mb-6">
                      <span className="text-sm">Imagine cu echipa / echipamente</span>
                   </div>
                   <div className="flex justify-between items-center border-t border-gray-100 pt-6">
                      <div>
                        <p className="text-3xl font-bold text-gray-900">500+</p>
                        <p className="text-xs text-gray-500 uppercase font-semibold">Proiecte Reușite</p>
                      </div>
                      <div className="h-8 w-px bg-gray-200"></div>
                       <div>
                        <p className="text-3xl font-bold text-gray-900">100%</p>
                        <p className="text-xs text-gray-500 uppercase font-semibold">Clienți Mulțumiți</p>
                      </div>
                   </div>
                </div>
            </div>
          </div>
        </div>
      </section>

      <Testimonials />
      
      <CTASection />

      {/* CONTACT FORM SECTION */}
      <section id="contact" className="py-24 bg-gray-50">
        <div className="max-w-3xl mx-auto px-4">
          <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
            <div className="p-8 md:p-12">
              <div className="text-center mb-10">
                <h2 className="text-3xl font-bold text-gray-900 mb-4">Contactează-ne</h2>
                <p className="text-gray-600">Completează formularul și te sunăm noi în cel mai scurt timp.</p>
              </div>

              <form className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Nume Complet</label>
                    <input type="text" className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition bg-gray-50 focus:bg-white" placeholder="Ion Popescu" />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Telefon</label>
                    <input type="tel" className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition bg-gray-50 focus:bg-white" placeholder="07xx xxx xxx" />
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Tipul lucrării</label>
                  <select className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition bg-gray-50 focus:bg-white text-gray-600">
                    <option>Selectează serviciul...</option>
                    <option>Instalație nouă</option>
                    <option>Reparație / Urgență</option>
                    <option>Schimbare Tablou</option>
                    <option>Smart Home</option>
                    <option>Altul</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Detalii proiect</label>
                  <textarea rows={4} className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition bg-gray-50 focus:bg-white" placeholder="Descrie pe scurt ce ai nevoie..."></textarea>
                </div>

                <button className="w-full bg-blue-600 text-white font-bold py-4 rounded-lg hover:bg-blue-700 transition shadow-lg hover:shadow-xl transform hover:-translate-y-0.5">
                  Trimite Solicitarea
                </button>
                <p className="text-center text-xs text-gray-400 mt-4">
                  Prin trimiterea acestui formular ești de acord cu prelucrarea datelor personale.
                </p>
              </form>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
