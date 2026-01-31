import Link from 'next/link';
import { Zap, Menu } from 'lucide-react';

export default function Navbar() {
  return (
    <nav className="bg-white shadow-md fixed w-full z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <div className="flex items-center">
            <Link href="/" className="flex items-center text-blue-600 font-bold text-xl">
              <Zap className="h-6 w-6 mr-2" />
              ElectroCivil
            </Link>
          </div>
          <div className="hidden md:flex space-x-8">
            <Link href="/" className="text-gray-700 hover:text-blue-600 transition">Acasă</Link>
            <Link href="/servicii" className="text-gray-700 hover:text-blue-600 transition">Servicii</Link>
            <Link href="/proiecte" className="text-gray-700 hover:text-blue-600 transition">Proiecte</Link>
            <Link href="/contact" className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition">
              Cere Ofertă
            </Link>
          </div>
          {/* Mobile menu button could go here */}
          <div className="md:hidden">
             <Menu className="h-6 w-6 text-gray-700" />
          </div>
        </div>
      </div>
    </nav>
  );
}
