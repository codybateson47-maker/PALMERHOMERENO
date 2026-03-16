import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, Phone } from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';

const features = [
  'Legal suite conversions',
  'In-law suite design',
  'Accessible entrances',
  'Egress window installation',
  'Moisture control systems',
  'Open concept layouts',
  'Energy-efficient upgrades',
  'Custom storage solutions',
];

const galleryImages = [
  'https://images.pexels.com/photos/1643384/pexels-photo-1643384.jpeg?auto=compress&cs=tinysrgb&w=600',
  'https://images.pexels.com/photos/1648776/pexels-photo-1648776.jpeg?auto=compress&cs=tinysrgb&w=600',
  'https://images.pexels.com/photos/1457847/pexels-photo-1457847.jpeg?auto=compress&cs=tinysrgb&w=600',
  'https://images.pexels.com/photos/2121121/pexels-photo-2121121.jpeg?auto=compress&cs=tinysrgb&w=600',
];

export default function BasementPage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-white">
      <Header />

      <section className="relative h-[70vh] flex items-center justify-center">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.pexels.com/photos/1643384/pexels-photo-1643384.jpeg?auto=compress&cs=tinysrgb&w=1920"
            alt="Basement remodeling and renovation in Abbotsford"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/50"></div>
        </div>
        <div className="relative z-10 text-center px-4 max-w-4xl">
          <p className="text-white/80 tracking-[0.3em] text-sm uppercase mb-4">Our Services</p>
          <h1 className="text-5xl sm:text-6xl lg:text-7xl text-white mb-6">
            Basement Remodeling
          </h1>
          <p className="text-lg sm:text-xl text-white/90 max-w-2xl mx-auto">
            Transform your basement into functional living space with expert basement remodeling in Abbotsford.
          </p>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-primary tracking-[0.2em] text-sm uppercase mb-4">
                Basement Renovation in Abbotsford
              </p>
              <h2 className="text-4xl sm:text-5xl text-gray-900 mb-6 leading-tight">
                Unlock Your Home's
                <br />
                Hidden Potential
              </h2>
              <p className="text-gray-600 leading-relaxed mb-6">
                Your basement holds incredible potential for additional living space. Our
                Abbotsford basement remodeling team specializes in transforming dark,
                unused areas into bright, functional rooms that add value to your home
                and quality to your life.
              </p>
              <p className="text-gray-600 leading-relaxed mb-8">
                Whether you're looking to create a legal suite, an in-law apartment, or
                simply more accessible living space, we bring years of experience to every
                basement renovation project in Abbotsford. Our basement remodeling experts
                handle everything from permits to finishing touches for your renovation.
              </p>
              <a
                href="tel:6042175282"
                className="inline-flex items-center gap-3 bg-primary text-white px-8 py-4 tracking-widest text-sm uppercase hover:bg-primary-600 transition"
              >
                <Phone size={18} />
                Get a Free Quote
              </a>
            </div>
            <div>
              <img
                src="https://images.pexels.com/photos/1648776/pexels-photo-1648776.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Basement renovation Abbotsford"
                className="w-full aspect-[4/5] object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-stone-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <p className="text-primary tracking-[0.2em] text-sm uppercase mb-4">
              Basement Remodeling in Abbotsford
            </p>
            <h2 className="text-4xl sm:text-5xl text-gray-900 mb-6">
              Basement Renovation Services
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <div key={index} className="bg-white p-6 flex items-center gap-4">
                <div className="w-10 h-10 flex-shrink-0 flex items-center justify-center border-2 border-primary">
                  <Check className="text-primary" size={20} />
                </div>
                <span className="text-gray-800">{feature}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-gray-900 marble-bg">
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <p className="text-white/60 tracking-[0.3em] text-sm uppercase mb-4">
              Basement Renovation Projects in Abbotsford
            </p>
            <h2 className="text-4xl sm:text-5xl text-white mb-6">
              Basement Remodeling Gallery
            </h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {galleryImages.map((image, index) => (
              <div key={index} className="relative overflow-hidden group">
                <img
                  src={image}
                  alt={`Basement renovation project in Abbotsford ${index + 1}`}
                  className="w-full aspect-square object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors duration-300" />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl sm:text-5xl text-gray-900 mb-6">
            Start Your Basement Renovation
          </h2>
          <p className="text-gray-600 mb-10 max-w-2xl mx-auto">
            Contact us today for a free consultation. As Abbotsford's trusted basement
            remodeling and renovation experts, we'll help you envision and create the
            perfect space for your basement renovation project.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="tel:6042175282"
              className="inline-flex items-center justify-center gap-3 bg-primary text-white px-10 py-4 tracking-widest text-sm uppercase hover:bg-primary-600 transition"
            >
              <Phone size={18} />
              Call Now
            </a>
            <Link
              to="/"
              className="inline-flex items-center justify-center gap-2 bg-gray-900 text-white px-10 py-4 tracking-widest text-sm uppercase hover:bg-gray-800 transition"
            >
              View All Services
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
