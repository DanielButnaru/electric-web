import Link from 'next/link';

export default function CTASection() {
  return (
    <section className="py-24 bg-blue-600 relative overflow-hidden">
      {/* Background patterns */}
      <div className="absolute top-0 left-0 w-full h-full opacity-10">
         <div className="absolute right-0 bottom-0 bg-white w-96 h-96 rounded-full blur-3xl translate-x-1/3 translate-y-1/3"></div>
         <div className="absolute left-0 top-0 bg-white w-64 h-64 rounded-full blur-3xl -translate-x-1/3 -translate-y-1/3"></div>
      </div>

      <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
        <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
          Siguranța casei tale nu suportă amânare
        </h2>
        <p className="text-xl text-blue-100 mb-10 max-w-2xl mx-auto">
          Programează o vizită cu unul dintre electricienii noștri autorizați și scapă de griji. Intervenții rapide și garanție inclusă.
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <Link 
            href="tel:0700000000" 
            className="px-8 py-4 bg-white text-blue-600 rounded-lg text-lg font-bold hover:bg-blue-50 transition shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
          >
            Sună Acum: 07xx xxx xxx
          </Link>
          <Link 
            href="#contact" 
            className="px-8 py-4 bg-blue-700 text-white border border-blue-500 rounded-lg text-lg font-bold hover:bg-blue-800 transition shadow-lg"
          >
            Scrie-ne un Mesaj
          </Link>
        </div>
        <p className="mt-6 text-blue-200 text-sm">
          * Răspundem la solicitări în maxim 24h
        </p>
      </div>
    </section>
  );
}
