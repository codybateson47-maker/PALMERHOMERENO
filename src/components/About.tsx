import { Shield, Clock, Award, Heart } from 'lucide-react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const features = [
  {
    icon: Shield,
    title: 'Licensed & Insured',
    description: 'Fully licensed contractors with comprehensive insurance for your peace of mind.',
  },
  {
    icon: Clock,
    title: 'On-Time Delivery',
    description: 'We respect your time and complete projects within the agreed timeline.',
  },
  {
    icon: Award,
    title: 'Quality Craftsmanship',
    description: 'Rated 4.6/5 stars by homeowners throughout the Abbotsford community.',
  },
  {
    icon: Heart,
    title: 'Customer Focused',
    description: 'Your vision is our priority. We listen, adapt, and deliver excellence.',
  },
];

export default function About() {
  const { ref: sectionRef, isVisible: sectionVisible } = useScrollAnimation<HTMLElement>();
  const { ref: featuresRef, isVisible: featuresVisible } = useScrollAnimation<HTMLDivElement>();

  return (
    <section id="about" className="py-24 bg-white" ref={sectionRef}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-24">
          <div
            className={`transition-all duration-1000 ${
              sectionVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-12'
            }`}
          >
            <p className="text-primary tracking-[0.2em] text-sm uppercase mb-4">
              About Palmer Home Renovation
            </p>
            <h2 className="text-4xl sm:text-5xl text-gray-900 mb-6 leading-tight">
              Transforming Houses
              <br />
              Into Dream Homes
            </h2>
            <p className="text-gray-600 leading-relaxed mb-6">
              Palmer Home Renovation brings over a decade of experience to every project,
              from stunning kitchen remodels to luxurious bathroom renovations. We believe
              your home should reflect your style and meet your family's needs - that's why
              we work closely with you to bring your vision to life.
            </p>
            <p className="text-gray-600 leading-relaxed">
              Our skilled craftsmen combine traditional techniques with modern innovation,
              delivering exceptional results that stand the test of time. Whether you're
              updating a single room or undertaking a complete home transformation, we're
              committed to quality, transparency, and your complete satisfaction.
            </p>
          </div>
          <div
            className={`relative transition-all duration-1000 delay-300 ${
              sectionVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-12'
            }`}
          >
            <img
              src="https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg?auto=compress&cs=tinysrgb&w=800"
              alt="Professional renovation team"
              className="w-full aspect-[4/5] object-cover"
            />
          </div>
        </div>

        <div ref={featuresRef} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={index}
                className={`text-center transition-all duration-700 ${
                  featuresVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
                style={{ transitionDelay: featuresVisible ? `${index * 150}ms` : '0ms' }}
              >
                <div className="w-16 h-16 mx-auto mb-6 flex items-center justify-center border-2 border-primary">
                  <Icon className="text-primary" size={28} />
                </div>
                <h3 className="text-lg text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{feature.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
