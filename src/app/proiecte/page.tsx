import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import CTASection from '@/components/CTASection';

export default function ProjectsPage() {
  const projects = [
    {
      title: "Instalație Completă Vilă P+1",
      category: "Rezidențial",
      location: "Corbeanca",
      desc: "Execuție instalație electrică, tablou general, iluminat exterior și sistem smart home.",
      image: "bg-slate-200" // Placeholder class
    },
    {
      title: "Modernizare Apartament 3 Camere",
      category: "Renovare",
      location: "București, Sector 1",
      desc: "Înlocuire completă instalație aluminiu cu cupru, montaj aparataj modular.",
      image: "bg-slate-300"
    },
    {
      title: "Iluminat Showroom Comercial",
      category: "Comercial",
      location: "Pipera",
      desc: "Sistem de iluminat pe șine, benzi LED și automatizare program orar.",
      image: "bg-slate-200"
    },
    {
      title: "Stații Încărcare Complex Rezidențial",
      category: "Auto",
      location: "Militari Residence",
      desc: "Instalare 5 stații de încărcare 22kW pentru locatari.",
      image: "bg-slate-300"
    },
    {
      title: "Sistem Smart Home Apartament",
      category: "Automatizări",
      location: "București, Sector 3",
      desc: "Integrare lumini, rulouri și termostate în Apple HomeKit.",
      image: "bg-slate-200"
    },
    {
      title: "Mentenanță Clădire Birouri",
      category: "Mentenanță",
      location: "Voluntari",
      desc: "Verificare PRAM, echilibrare faze și mentenanță preventivă.",
      image: "bg-slate-300"
    }
  ];

  return (
    <main className="min-h-screen bg-gray-50">
      <Navbar />
      
      {/* Header */}
      <section className="bg-slate-900 text-white pt-32 pb-16">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Portofoliu Proiecte</h1>
          <p className="text-xl text-slate-300 max-w-2xl mx-auto">
            Câteva dintre lucrările care ne recomandă. Calitatea execuției este cartea noastră de vizită.
          </p>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, idx) => (
              <div key={idx} className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition border border-gray-100 flex flex-col">
                {/* Image Placeholder */}
                <div className={`h-64 w-full ${project.image} flex items-center justify-center text-slate-500`}>
                  Imagine Proiect
                </div>
                
                <div className="p-6 flex-1 flex flex-col">
                  <div className="flex justify-between items-start mb-2">
                    <span className="px-3 py-1 bg-blue-50 text-blue-600 text-xs font-bold uppercase rounded-full">
                      {project.category}
                    </span>
                    <span className="text-xs text-gray-400 flex items-center">
                      {project.location}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{project.title}</h3>
                  <p className="text-gray-600 text-sm mb-4 flex-1">
                    {project.desc}
                  </p>
                </div>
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
