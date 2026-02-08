import { ImageWithFallback } from './figma/ImageWithFallback';

const galleryImages = [
  {
    url: '/BrankoIDjeka.jpeg',
    alt: 'Branko i Djeka'
  },
  {
    url: '/kick.jpeg',
    alt: 'Kickbox'
  },
  {
    url: '/Takmicenje.jpeg',
    alt: 'Takmicenje'
  },
  {
    url: '/gym1.jpeg',
    alt: 'Teretana'
  },
  {
    url: '/gym2.jpeg',
    alt: 'Teretana'
  },
  {
    url: '/sala1.jpeg',
    alt: 'Sala'
  }
];

export function Gallery() {
  return (
    <section id="gallery" className="py-20 bg-zinc-950 relative">
      {/* Decorative lines */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-red-600 to-transparent"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl mb-4 text-white tracking-widest uppercase">
            <span className="text-red-600">Galerija</span>
          </h2>
          <div className="w-32 h-1 bg-red-600 mx-auto mb-6"></div>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Pogledaj gde se stvaraju šampioni
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {galleryImages.map((image, index) => (
            <div 
              key={index}
              className="relative overflow-hidden h-80 border-2 border-red-900/30 hover:border-red-600 transition-all duration-300 group"
            >
              <ImageWithFallback
                src={image.url}
                alt={image.alt}
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-500"
              />
              <div className="absolute inset-0 bg-black/50 group-hover:bg-black/20 transition-all duration-300"></div>
              <div className="absolute inset-0 border-2 border-transparent group-hover:border-red-600 transition-all duration-300"></div>
            </div>
          ))}
        </div>
      </div>

      {/* Decorative lines */}
      <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-red-600 to-transparent"></div>
    </section>
  );
}
