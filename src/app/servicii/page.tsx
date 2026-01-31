import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import CTASection from '@/components/CTASection';
import { Home, Wrench, Lightbulb, ShieldCheck, Cpu, Plug } from 'lucide-react';

export default function ServicesPage() {
  const services = [
    {
      icon: Home,
      title: "Instalații Electrice Interioare",
      description: "Executăm instalații complete pentru case, apartamente și birouri. De la proiectare până la montajul final al aparatajului.",
      features: ["Circuite prize și iluminat", "Tablouri electrice", "Împământare", "Paratrăsnet"]
    },
    {
      icon: Wrench,
      title: "Mentenanță și Reparații",
      description: "Asigurăm funcționarea optimă a instalațiilor electrice. Intervenim rapid pentru remedierea defecțiunilor.",
      features: ["Depanare circuite", "Schimbare siguranțe", "Verificări PRAM", "Mentenanță asociații"]
    },
    {
      icon: Lightbulb,
      title: "Iluminat LED și Decorativ",
      description: "Soluții moderne de iluminat pentru eficiență energetică și design deosebit.",
      features: ["Benzi LED", "Profile aluminiu", "Spoturi și aplice", "Iluminat arhitectural"]
    },
    {
      icon: Cpu,
      title: "Smart Home & Automatizări",
      description: "Transformă-ți casa într-o locuință inteligentă. Controlează totul de pe telefon.",
      features: ["Control lumini", "Control temperatură", "Senzori inundație/fum", "Scenarii automate"]
    },
    {
      icon: ShieldCheck,
      title: "Sisteme de Securitate",
      description: "Protejează-ți locuința cu sisteme moderne de supraveghere și alarmă.",
      features: ["Camere video", "Sisteme alarmă", "Interfoane/Videointerfoane", "Control acces"]
    },
    {
      icon: Plug,
      title: "Stații Încărcare Auto",
      description: "Instalare stații de încărcare pentru mașini electrice în garajul sau parcarea ta.",
      features: ["Stații AC/DC", "Circuite dedicate", "Protecții diferențiale", "Consultanță putere"]
    }
  ];

  return (
    <main className="min-h-screen bg-gray-50">
      <Navbar />
      
      {/* Header */}
      <section className="bg-slate-900 text-white pt-32 pb-16">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Serviciile Noastre</h1>
          <p className="text-xl text-slate-300 max-w-2xl mx-auto">
            Oferim gama completă de servicii electrice, executate de profesioniști autorizați la cele mai înalte standarde.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, idx) => (
              <div key={idx} className="bg-white p-8 rounded-xl shadow-sm hover:shadow-lg transition border border-gray-100 group">
                <div className="w-14 h-14 bg-blue-50 rounded-lg flex items-center justify-center text-blue-600 mb-6 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                  <service.icon className="h-7 w-7" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{service.title}</h3>
                <p className="text-gray-600 mb-6 text-sm leading-relaxed">
                  {service.description}
                </p>
                <ul className="space-y-2">
                  {service.features.map((feature, i) => (
                    <li key={i} className="flex items-center text-sm text-gray-500">
                      <div className="w-1.5 h-1.5 bg-blue-400 rounded-full mr-2"></div>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
      <Footer />
    </main>
  );
}
