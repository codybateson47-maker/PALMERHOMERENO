import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, Phone } from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';

const features = [
  'Accessible cabinet design',
  'Pull-out shelving',
  'Lowered countertops',
  'Touchless faucets',
  'Easy-grip hardware',
  'Better lighting solutions',
  'Anti-fatigue flooring',
  'Open floor plans',
];

const galleryImages = [
  'https://images.pexels.com/photos/2724749/pexels-photo-2724749.jpeg?auto=compress&cs=tinysrgb&w=600',
  'https://images.pexels.com/photos/2724748/pexels-photo-2724748.jpeg?auto=compress&cs=tinysrgb&w=600',
  'https://images.pexels.com/photos/2062426/pexels-photo-2062426.jpeg?auto=compress&cs=tinysrgb&w=600',
  'https://images.pexels.com/photos/1599791/pexels-photo-1599791.jpeg?auto=compress&cs=tinysrgb&w=600',
];

export default function KitchensPage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-white">
      <Header />

      <section className="relative h-[70vh] flex items-center justify-center">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.pexels.com/photos/2724749/pexels-photo-2724749.jpeg?auto=compress&cs=tinysrgb&w=1920"
            alt="Kitchen remodeling and renovation in Abbotsford"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/50"></div>
        </div>
        <div className="relative z-10 text-center px-4 max-w-4xl">
          <p className="text-white/80 tracking-[0.3em] text-sm uppercase mb-4">Our Services</p>
          <h1 className="text-5xl sm:text-6xl lg:text-7xl text-white mb-6">
            Kitchen Remodeling
          </h1>
          <p className="text-lg sm:text-xl text-white/90 max-w-2xl mx-auto">
            Modern kitchen remodeling in Abbotsford designed for accessibility, comfort, and everyday joy.
          </p>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-primary tracking-[0.2em] text-sm uppercase mb-4">
                Kitchen Renovation in Abbotsford
              </p>
              <h2 className="text-4xl sm:text-5xl text-gray-900 mb-6 leading-tight">
                Your Kitchen Remodeler
                <br />
                in Abbotsford
              </h2>
              <p className="text-gray-600 leading-relaxed mb-6">
                The kitchen is the heart of every home. Our Abbotsford kitchen remodeling
                approach focuses on creating spaces that are both beautiful and practical,
                with thoughtful accessibility features that make cooking and gathering easier.
              </p>
              <p className="text-gray-600 leading-relaxed mb-8">
                From pull-out shelving to lowered countertops, we incorporate smart design
                solutions that allow you to maintain your independence in the kitchen.
                Every kitchen renovation project in Abbotsford is tailored to your specific
                needs and lifestyle. Our kitchen remodeling experts bring years of experience
                to every renovation we complete in the Fraser Valley.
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
                src="https://images.pexels.com/photos/2062426/pexels-photo-2062426.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Kitchen renovation Abbotsford"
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
              Kitchen Remodeling in Abbotsford
            </p>
            <h2 className="text-4xl sm:text-5xl text-gray-900 mb-6">
              Kitchen Remodeler Services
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
              Kitchen Renovation Projects in Abbotsford
            </p>
            <h2 className="text-4xl sm:text-5xl text-white mb-6">
              Kitchen Remodeling Gallery
            </h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {galleryImages.map((image, index) => (
              <div key={index} className="relative overflow-hidden group">
                <img
                  src={image}
                  alt={`Kitchen renovation project in Abbotsford ${index + 1}`}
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
            Start Your Kitchen Renovation
          </h2>
          <p className="text-gray-600 mb-10 max-w-2xl mx-auto">
            Contact us today for a free consultation. As Abbotsford's trusted kitchen
            remodeling and renovation experts, we'll discuss your vision and provide
            a detailed estimate for your kitchen renovation project.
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
