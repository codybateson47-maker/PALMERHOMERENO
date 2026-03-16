import { Phone, MapPin, Clock } from 'lucide-react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

export default function Contact() {
  const { ref: headerRef, isVisible: headerVisible } = useScrollAnimation<HTMLDivElement>();
  const { ref: cardsRef, isVisible: cardsVisible } = useScrollAnimation<HTMLDivElement>();
  const { ref: mapRef, isVisible: mapVisible } = useScrollAnimation<HTMLDivElement>();
  const { ref: ctaRef, isVisible: ctaVisible } = useScrollAnimation<HTMLDivElement>();

  return (
    <section id="contact" className="py-24 bg-stone-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          ref={headerRef}
          className={`text-center mb-16 transition-all duration-1000 ${
            headerVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <p className="text-primary tracking-[0.2em] text-sm uppercase mb-4">
            Contact Us
          </p>
          <h2 className="text-4xl sm:text-5xl text-gray-900 mb-6">
            Ready to Get Started?
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Let's discuss how we can make your home safer and more comfortable.
            Contact us today for a free consultation.
          </p>
        </div>

        <div ref={cardsRef} className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
          <div
            className={`bg-white p-10 text-center transition-all duration-700 ${
              cardsVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
            style={{ transitionDelay: cardsVisible ? '0ms' : '0ms' }}
          >
            <div className="w-14 h-14 mx-auto mb-6 flex items-center justify-center border-2 border-primary">
              <Phone className="text-primary" size={24} />
            </div>
            <h3 className="text-lg text-gray-900 mb-3">Call Us</h3>
            <a
              href="tel:6042175282"
              className="text-primary text-xl hover:text-primary-600 transition"
            >
              (604) 217-5282
            </a>
          </div>

          <div
            className={`bg-white p-10 text-center transition-all duration-700 ${
              cardsVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
            style={{ transitionDelay: cardsVisible ? '150ms' : '0ms' }}
          >
            <div className="w-14 h-14 mx-auto mb-6 flex items-center justify-center border-2 border-primary">
              <MapPin className="text-primary" size={24} />
            </div>
            <h3 className="text-lg text-gray-900 mb-3">Location</h3>
            <p className="text-gray-600">Montrose Ave</p>
            <p className="text-gray-600">Abbotsford, BC V2S</p>
          </div>

          <div
            className={`bg-white p-10 text-center transition-all duration-700 ${
              cardsVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
            style={{ transitionDelay: cardsVisible ? '300ms' : '0ms' }}
          >
            <div className="w-14 h-14 mx-auto mb-6 flex items-center justify-center border-2 border-primary">
              <Clock className="text-primary" size={24} />
            </div>
            <h3 className="text-lg text-gray-900 mb-3">Business Hours</h3>
            <p className="text-gray-600">Monday - Friday</p>
            <p className="text-gray-600">8:00 AM - 6:00 PM</p>
          </div>
        </div>

        <div
          ref={mapRef}
          className={`mb-16 aspect-[21/9] w-full transition-all duration-1000 ${
            mapVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
          }`}
        >
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d83456.12!2d-122.5951722!3d49.0486964!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x548435935f2e48f9%3A0x3717723fd9651d0f!2sPalmer%20Home%20Renovation!5e0!3m2!1sen!2sca!4v1710000000000!5m2!1sen!2sca"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Palmer Home Renovation Location"
            className="w-full h-full"
          />
        </div>

        <div
          ref={ctaRef}
          className={`bg-primary p-12 sm:p-16 text-center transition-all duration-1000 ${
            ctaVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <h3 className="text-3xl sm:text-4xl text-white mb-4">
            Free Consultation
          </h3>
          <p className="text-white/80 mb-8 max-w-xl mx-auto">
            Get expert advice on your renovation project. We'll assess your needs
            and provide a detailed estimate at no cost.
          </p>
          <a
            href="tel:6042175282"
            className="inline-flex items-center gap-3 bg-white text-gray-900 px-10 py-4 tracking-widest text-sm uppercase hover:bg-gray-100 transition"
          >
            <Phone size={18} />
            Call Now
          </a>
        </div>
      </div>
    </section>
  );
}
