import { MessageSquareQuote } from 'lucide-react';

export default function Testimonials() {
  const reviews = [
    {
      name: "Popescu Ion",
      role: "Proprietar Casă",
      text: "O echipă de profesioniști desăvârșiți. Au refăcut complet instalația electrică la o casă veche și totul a decurs impecabil. Recomand cu încredere!",
      rating: 5
    },
    {
      name: "Maria Dumitrescu",
      role: "Administrator Bloc",
      text: "Colaborăm de 3 ani pentru mentenanța asociației. Promptitudine și seriozitate de fiecare dată când avem o urgență.",
      rating: 5
    },
    {
      name: "Andrei Ionescu",
      role: "Dezvoltator Imobiliar",
      text: "ElectroCivil ne-a ajutat cu proiectarea și execuția pentru un complex de 4 vile. Au respectat termenele și bugetul.",
      rating: 5
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-gray-900">Ce spun clienții noștri</h2>
          <p className="text-gray-600 mt-2">Recenzii reale de la oameni care au avut încredere în noi</p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          {reviews.map((review, idx) => (
            <div key={idx} className="bg-gray-50 p-8 rounded-2xl relative shadow-sm border border-gray-100 hover:shadow-md transition">
              <MessageSquareQuote className="absolute top-8 right-8 text-blue-100 h-10 w-10 rotate-180" />
              <div className="flex text-yellow-400 mb-4">
                {[...Array(review.rating)].map((_, i) => (
                  <svg key={i} className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                    <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                  </svg>
                ))}
              </div>
              <p className="text-gray-700 italic mb-6 leading-relaxed">"{review.text}"</p>
              <div className="border-t border-gray-200 pt-4 mt-auto">
                <h4 className="font-bold text-gray-900">{review.name}</h4>
                <p className="text-sm text-gray-500">{review.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
