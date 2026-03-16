import { Phone, Menu, X, ChevronDown } from 'lucide-react';
import { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const isHomePage = location.pathname === '/';

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    if (isHomePage) {
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
        setMobileMenuOpen(false);
      }
    } else {
      navigate('/', { state: { scrollTo: id } });
    }
  };

  useEffect(() => {
    if (location.state?.scrollTo) {
      setTimeout(() => {
        const element = document.getElementById(location.state.scrollTo);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    }
  }, [location]);

  return (
    <header
      className={`fixed w-full z-50 transition-all duration-300 ${
        scrolled ? 'bg-white shadow-md' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          <Link to="/" className="flex items-center">
            <img
              src="https://imgur.com/cW9JMh0.png"
              alt="Palmer Home Renovation"
              className="h-10 w-auto"
            />
          </Link>

          <nav className="hidden md:flex items-center space-x-8">
            <div
              className="relative"
              onMouseEnter={() => setServicesOpen(true)}
              onMouseLeave={() => setServicesOpen(false)}
            >
              <button
                className={`flex items-center gap-1 tracking-wider text-sm uppercase transition ${
                  scrolled ? 'text-gray-700 hover:text-primary' : 'text-white hover:text-accent'
                }`}
              >
                Services
                <ChevronDown size={14} />
              </button>
              {servicesOpen && (
                <div className="absolute top-full left-0 pt-2">
                  <div className="bg-white shadow-lg py-2 min-w-[220px]">
                    <Link
                      to="/kitchen-remodeling"
                      className="block px-4 py-2 text-gray-700 hover:bg-gray-50 tracking-wider text-sm uppercase"
                    >
                      Kitchen Remodeling
                    </Link>
                    <Link
                      to="/bathroom-remodeling"
                      className="block px-4 py-2 text-gray-700 hover:bg-gray-50 tracking-wider text-sm uppercase"
                    >
                      Bathroom Remodeling
                    </Link>
                    <Link
                      to="/basement-remodeling"
                      className="block px-4 py-2 text-gray-700 hover:bg-gray-50 tracking-wider text-sm uppercase"
                    >
                      Basement Remodeling
                    </Link>
                    <Link
                      to="/remodeling"
                      className="block px-4 py-2 text-gray-700 hover:bg-gray-50 tracking-wider text-sm uppercase"
                    >
                      Remodeling
                    </Link>
                  </div>
                </div>
              )}
            </div>
            <button
              onClick={() => scrollToSection('gallery')}
              className={`tracking-wider text-sm uppercase transition ${
                scrolled ? 'text-gray-700 hover:text-primary' : 'text-white hover:text-accent'
              }`}
            >
              Gallery
            </button>
            <button
              onClick={() => scrollToSection('about')}
              className={`tracking-wider text-sm uppercase transition ${
                scrolled ? 'text-gray-700 hover:text-primary' : 'text-white hover:text-accent'
              }`}
            >
              About
            </button>
            <button
              onClick={() => scrollToSection('contact')}
              className={`tracking-wider text-sm uppercase transition ${
                scrolled ? 'text-gray-700 hover:text-primary' : 'text-white hover:text-accent'
              }`}
            >
              Contact
            </button>
            <a
              href="tel:6042175282"
              className={`flex items-center gap-2 tracking-wider text-sm transition ${
                scrolled ? 'text-gray-700 hover:text-primary' : 'text-white hover:text-accent'
              }`}
            >
              <Phone size={16} />
              (604) 217-5282
            </a>
            <button
              onClick={() => scrollToSection('contact')}
              className="bg-primary text-white px-6 py-2.5 tracking-wider text-sm uppercase hover:bg-primary-600 transition"
            >
              Get an Estimate
            </button>
          </nav>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className={`md:hidden ${scrolled ? 'text-gray-700' : 'text-white'}`}
          >
            {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-200">
          <div className="px-4 py-4 space-y-1">
            <div className="border-b border-gray-100 pb-2 mb-2">
              <p className="px-4 py-2 text-gray-500 tracking-wider text-xs uppercase">Services</p>
              <Link
                to="/kitchen-remodeling"
                onClick={() => setMobileMenuOpen(false)}
                className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-50 tracking-wider text-sm"
              >
                Kitchen Remodeling
              </Link>
              <Link
                to="/bathroom-remodeling"
                onClick={() => setMobileMenuOpen(false)}
                className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-50 tracking-wider text-sm"
              >
                Bathroom Remodeling
              </Link>
              <Link
                to="/basement-remodeling"
                onClick={() => setMobileMenuOpen(false)}
                className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-50 tracking-wider text-sm"
              >
                Basement Remodeling
              </Link>
              <Link
                to="/remodeling"
                onClick={() => setMobileMenuOpen(false)}
                className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-50 tracking-wider text-sm"
              >
                Remodeling
              </Link>
            </div>
            <button
              onClick={() => {
                scrollToSection('gallery');
                setMobileMenuOpen(false);
              }}
              className="block w-full text-left px-4 py-3 text-gray-700 hover:bg-gray-50 tracking-wider text-sm uppercase"
            >
              Gallery
            </button>
            <button
              onClick={() => {
                scrollToSection('about');
                setMobileMenuOpen(false);
              }}
              className="block w-full text-left px-4 py-3 text-gray-700 hover:bg-gray-50 tracking-wider text-sm uppercase"
            >
              About
            </button>
            <button
              onClick={() => {
                scrollToSection('contact');
                setMobileMenuOpen(false);
              }}
              className="block w-full text-left px-4 py-3 text-gray-700 hover:bg-gray-50 tracking-wider text-sm uppercase"
            >
              Contact
            </button>
            <a
              href="tel:6042175282"
              className="flex items-center gap-2 px-4 py-3 text-gray-700 tracking-wider text-sm"
            >
              <Phone size={16} />
              (604) 217-5282
            </a>
            <button
              onClick={() => {
                scrollToSection('contact');
                setMobileMenuOpen(false);
              }}
              className="w-full bg-primary text-white px-6 py-3 tracking-wider text-sm uppercase hover:bg-primary-600 transition mt-2"
            >
              Get an Estimate
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
