import { CheckCircle2, ArrowRight } from 'lucide-react';
import Link from 'next/link';

export default function Process() {
  const steps = [
    {
      number: "01",
      title: "Evaluare & Ofertare",
      desc: "Ne deplasăm la locație pentru a evalua situația și îți oferim o estimare corectă a costurilor și timpului necesar."
    },
    {
      number: "02",
      title: "Proiectare Tehnică",
      desc: "Realizăm planul detaliat al instalației conform normativelor, asigurându-ne că totul este eficient și sigur."
    },
    {
      number: "03",
      title: "Execuție & Montaj",
      desc: "Echipa noastră de electricieni autorizați execută lucrarea folosind echipamente profesionale și materiale premium."
    },
    {
      number: "04",
      title: "Verificare & Predare",
      desc: "Testăm instalația, emitem buletinul PRAM (dacă este cazul) și îți predăm lucrarea cu garanție completă."
    }
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-4">
          <div>
            <span className="text-blue-600 font-bold tracking-wide uppercase text-sm">Cum lucrăm</span>
            <h2 className="text-3xl font-bold text-gray-900 mt-2">Procesul nostru de lucru</h2>
            <p className="text-gray-600 mt-2 max-w-xl">
              Transparență totală de la primul apel până la finalizarea lucrării. Fără costuri ascunse.
            </p>
          </div>
          <Link href="#contact" className="hidden md:flex items-center text-blue-600 font-semibold hover:text-blue-700 transition group">
            Cere o evaluare <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <div className="grid md:grid-cols-4 gap-8">
          {steps.map((step, idx) => (
            <div key={idx} className="relative">
              <div className="text-6xl font-black text-slate-200/50 mb-4 absolute -top-8 -left-4 z-0 select-none">
                {step.number}
              </div>
              <div className="relative z-10 bg-white p-6 rounded-xl border border-gray-100 shadow-sm h-full hover:-translate-y-1 transition duration-300">
                <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 mb-4">
                  <CheckCircle2 className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{step.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {step.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-12 text-center md:hidden">
          <Link href="#contact" className="inline-flex items-center text-blue-600 font-semibold hover:text-blue-700 transition">
            Cere o evaluare <ArrowRight className="ml-2 h-5 w-5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
