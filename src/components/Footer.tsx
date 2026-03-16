import { Phone, MapPin, Clock } from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router-dom';

export default function Footer() {
  const location = useLocation();
  const navigate = useNavigate();
  const isHomePage = location.pathname === '/';

  const scrollToSection = (id: string) => {
    if (isHomePage) {
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    } else {
      navigate('/', { state: { scrollTo: id } });
    }
  };

  return (
    <footer className="bg-gray-900 marble-bg text-white py-16">
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="md:col-span-2">
            <Link to="/">
              <img
                src="https://imgur.com/cW9JMh0.png"
                alt="Palmer Home Renovation"
                className="h-10 w-auto mb-6"
              />
            </Link>
            <p className="text-gray-400 leading-relaxed max-w-md">
              Quality home modifications and remodeling serving Abbotsford, BC.
              Helping families create safer, more accessible homes for aging in place.
            </p>
          </div>

          <div>
            <h4 className="tracking-wider text-sm uppercase mb-6">Services</h4>
            <ul className="space-y-3">
              <li>
                <Link
                  to="/kitchen-remodeling"
                  className="text-gray-400 hover:text-white transition"
                >
                  Kitchen Remodeling
                </Link>
              </li>
              <li>
                <Link
                  to="/bathroom-remodeling"
                  className="text-gray-400 hover:text-white transition"
                >
                  Bathroom Remodeling
                </Link>
              </li>
              <li>
                <Link
                  to="/basement-remodeling"
                  className="text-gray-400 hover:text-white transition"
                >
                  Basement Remodeling
                </Link>
              </li>
              <li>
                <Link
                  to="/remodeling"
                  className="text-gray-400 hover:text-white transition"
                >
                  Remodeling
                </Link>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection('gallery')}
                  className="text-gray-400 hover:text-white transition"
                >
                  Gallery
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection('about')}
                  className="text-gray-400 hover:text-white transition"
                >
                  About
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="tracking-wider text-sm uppercase mb-6">Contact</h4>
            <p className="text-white font-medium mb-4">Palmer Home Renovation</p>
            <ul className="space-y-3 text-gray-400">
              <li className="flex items-center gap-3">
                <Phone size={16} className="text-primary" />
                <a href="tel:6042175282" className="hover:text-white transition">
                  (604) 217-5282
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin size={16} className="text-primary mt-1" />
                <span>
                  Montrose Ave
                  <br />
                  Abbotsford, BC V2S
                </span>
              </li>
              <li className="flex items-start gap-3 mt-4">
                <Clock size={16} className="text-primary mt-1" />
                <div className="text-sm">
                  <p className="text-white font-medium mb-2">Business Hours</p>
                  <div className="grid grid-cols-2 gap-x-4 gap-y-1">
                    <span>Mon - Fri</span>
                    <span>8 a.m. - 5 p.m.</span>
                    <span>Saturday</span>
                    <span>9 a.m. - 4 p.m.</span>
                    <span>Sunday</span>
                    <span>Closed</span>
                  </div>
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 text-center text-gray-500 text-sm">
          <p>&copy; {new Date().getFullYear()} Palmer Home Renovation. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
