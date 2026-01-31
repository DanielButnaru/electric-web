import { Phone, Mail, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-3 gap-8">
        <div>
          <h3 className="text-xl font-bold mb-4">ElectroCivil</h3>
          <p className="text-gray-400">
            Profesionalism și siguranță în instalații electrice civile. 
            Soluții moderne pentru casa ta.
          </p>
        </div>
        <div>
          <h3 className="text-xl font-bold mb-4">Contact</h3>
          <ul className="space-y-2 text-gray-400">
            <li className="flex items-center"><Phone className="h-4 w-4 mr-2" /> 07xx xxx xxx</li>
            <li className="flex items-center"><Mail className="h-4 w-4 mr-2" /> contact@electrocivil.ro</li>
            <li className="flex items-center"><MapPin className="h-4 w-4 mr-2" /> București, Sector X</li>
          </ul>
        </div>
        <div>
          <h3 className="text-xl font-bold mb-4">Program</h3>
          <p className="text-gray-400">Luni - Vineri: 08:00 - 18:00</p>
          <p className="text-gray-400">Sâmbătă: 09:00 - 14:00</p>
        </div>
      </div>
      <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-500 text-sm">
        &copy; {new Date().getFullYear()} ElectroCivil. Toate drepturile rezervate.
      </div>
    </footer>
  );
}
