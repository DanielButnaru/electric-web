import { Users, HardHat, ClipboardCheck, Clock } from 'lucide-react';

export default function Stats() {
  const stats = [
    { label: 'Ani de Experiență', value: '12+', icon: Clock },
    { label: 'Proiecte Finalizate', value: '500+', icon: ClipboardCheck },
    { label: 'Clienți Mulțumiți', value: '100%', icon: Users },
    { label: 'Electricieni Autorizați', value: '15', icon: HardHat },
  ];

  return (
    <section className="bg-slate-900 text-white py-12 border-y border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {stats.map((stat, index) => (
            <div key={index} className="p-4 hover:bg-slate-800 rounded-lg transition duration-300">
              <div className="flex justify-center mb-4 text-blue-400">
                <stat.icon className="h-8 w-8" />
              </div>
              <div className="text-3xl md:text-4xl font-bold mb-2 text-white">{stat.value}</div>
              <div className="text-slate-400 text-sm uppercase tracking-wider font-semibold">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
