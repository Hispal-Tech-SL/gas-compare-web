import { useState, useEffect } from 'react'

const Hero = () => {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  const scrollToDownload = () => {
    document.getElementById('download')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section className="relative min-h-screen flex items-center bg-gradient-to-br from-primary-500 via-primary-600 to-primary-700 overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-primary-400 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-accent-400 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-primary-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-4000"></div>
      </div>

      {/* App Name & Icon - Top Left */}
      <div className="absolute top-3 left-3 sm:top-4 sm:left-4 md:top-6 md:left-6 z-20 flex items-center gap-2 sm:gap-3">
        <div className="w-14 h-14 sm:w-16 sm:h-16 md:w-16 md:h-16 rounded-2xl overflow-hidden shadow-2xl flex-shrink-0 bg-gray-900">
          <img src="/icon-192.png" alt="GasCompare" className="w-full h-full object-cover" />
        </div>
        <div>
          <h2 className="text-2xl sm:text-3xl font-bold text-white leading-tight">GasCompare</h2>
          <p className="text-xs sm:text-sm text-primary-100 leading-tight">Tu app de confianza</p>
        </div>
      </div>

      <div className="relative z-10 w-full">
        <div className="container mx-auto px-4 sm:px-6 py-20 md:py-24 lg:py-0">
          <div className={`transition-all duration-1000 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
            <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center">
              {/* Left side - Text content */}
              <div className="text-center lg:text-left space-y-6 md:space-y-8">
                {/* Heading */}
                <div>
                  <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight">
                    Encuentra la gasolinera
                    <br />
                    <span className="text-accent-200">más barata</span>
                    <br />
                    cerca de ti
                  </h1>
                </div>

                {/* Description */}
                <p className="text-lg sm:text-xl md:text-2xl text-primary-50 max-w-2xl mx-auto lg:mx-0 font-light leading-relaxed">
                  Ahorra dinero en cada repostaje. Compara precios de gasolina y diesel en tiempo real
                  de más de 11.000 estaciones en toda España.
                </p>

                {/* CTA Buttons */}
                <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center lg:justify-start">
                  <button
                    onClick={scrollToDownload}
                    className="group relative px-6 py-3 sm:px-8 sm:py-4 bg-white text-primary-600 rounded-full font-semibold text-base sm:text-lg shadow-2xl hover:shadow-3xl transform hover:-translate-y-1 transition-all duration-300 flex items-center justify-center gap-2 sm:gap-3"
                  >
                    <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M17.6,9.48l1.84-3.18c0.16-0.31,0.04-0.69-0.26-0.85c-0.29-0.15-0.65-0.06-0.83,0.22l-1.88,3.24 c-2.86-1.21-6.08-1.21-8.94,0L5.65,5.67c-0.19-0.29-0.58-0.38-0.87-0.2C4.5,5.65,4.41,6.01,4.56,6.3L6.4,9.48 C3.3,11.25,1.28,14.44,1,18h22C22.72,14.44,20.7,11.25,17.6,9.48z M7,15.25c-0.69,0-1.25-0.56-1.25-1.25 c0-0.69,0.56-1.25,1.25-1.25S8.25,13.31,8.25,14C8.25,14.69,7.69,15.25,7,15.25z M17,15.25c-0.69,0-1.25-0.56-1.25-1.25 c0-0.69,0.56-1.25,1.25-1.25s1.25,0.56,1.25,1.25C18.25,14.69,17.69,15.25,17,15.25z"/>
                    </svg>
                    Descargar para Android
                    <svg className="w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </button>

                  <a
                    href="https://play.google.com/store/apps/details?id=com.gasfinder.app"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-6 py-3 sm:px-8 sm:py-4 bg-transparent border-2 border-white text-white rounded-full font-semibold text-base sm:text-lg hover:bg-white hover:text-primary-600 transition-all duration-300 text-center"
                  >
                    Ver en Google Play
                  </a>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 lg:gap-8 pt-6 sm:pt-8">
                  <div className="text-center lg:text-left">
                    <div className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-1 sm:mb-2">+11K</div>
                    <div className="text-primary-100 text-xs sm:text-sm md:text-base">Estaciones</div>
                  </div>
                  <div className="text-center lg:text-left">
                    <div className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-1 sm:mb-2">100%</div>
                    <div className="text-primary-100 text-xs sm:text-sm md:text-base">Gratis</div>
                  </div>
                  <div className="text-center lg:text-left">
                    <div className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-1 sm:mb-2">Real</div>
                    <div className="text-primary-100 text-xs sm:text-sm md:text-base">Tiempo Real</div>
                  </div>
                  <div className="text-center lg:text-left">
                    <div className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-1 sm:mb-2">España</div>
                    <div className="text-primary-100 text-xs sm:text-sm md:text-base">Cobertura Total</div>
                  </div>
                </div>
              </div>

              {/* Right side - Gas Station Illustration */}
              <div className="hidden lg:flex justify-center items-center">
                <div className="relative w-full max-w-lg">
                  <svg viewBox="0 0 400 400" className="w-full h-auto drop-shadow-2xl">
                    {/* Gas pump */}
                    <g>
                      {/* Pump body */}
                      <rect x="120" y="150" width="160" height="200" rx="10" fill="#ffffff" opacity="0.95"/>
                      <rect x="130" y="160" width="140" height="80" rx="8" fill="#3DDC84"/>

                      {/* Price display */}
                      <text x="200" y="200" textAnchor="middle" fontSize="28" fontWeight="bold" fill="#ffffff">
                        1.45€
                      </text>
                      <text x="200" y="225" textAnchor="middle" fontSize="14" fill="#ffffff">
                        /litro
                      </text>

                      {/* Buttons */}
                      <rect x="140" y="260" width="50" height="30" rx="5" fill="#FFB038"/>
                      <rect x="205" y="260" width="50" height="30" rx="5" fill="#FFB038"/>
                      <rect x="140" y="305" width="50" height="30" rx="5" fill="#e0e0e0"/>
                      <rect x="205" y="305" width="50" height="30" rx="5" fill="#e0e0e0"/>

                      {/* Nozzle holder */}
                      <rect x="290" y="180" width="40" height="60" rx="8" fill="#ffffff" opacity="0.9"/>
                      <circle cx="310" cy="210" r="15" fill="#3DDC84"/>

                      {/* Hose */}
                      <path d="M 310 225 Q 340 240, 340 270" stroke="#333333" strokeWidth="8" fill="none" strokeLinecap="round"/>

                      {/* Nozzle */}
                      <rect x="330" y="270" width="25" height="40" rx="5" fill="#333333"/>
                      <rect x="325" y="285" width="10" height="15" fill="#FFB038"/>
                    </g>

                    {/* Location pin with gas icon */}
                    <g transform="translate(70, 80)">
                      <path d="M 30 0 C 13.5 0 0 13.5 0 30 C 0 52.5 30 80 30 80 S 60 52.5 60 30 C 60 13.5 46.5 0 30 0 Z" fill="#FFB038"/>
                      <circle cx="30" cy="30" r="20" fill="#ffffff"/>
                      <path d="M 30 20 L 25 30 L 30 28 L 35 30 Z" fill="#FFB038"/>
                    </g>

                    {/* Floating price tags */}
                    <g opacity="0.9">
                      <rect x="50" y="200" width="60" height="35" rx="8" fill="#ffffff"/>
                      <text x="80" y="220" textAnchor="middle" fontSize="16" fontWeight="bold" fill="#3DDC84">1.42€</text>
                    </g>

                    <g opacity="0.9">
                      <rect x="290" y="100" width="60" height="35" rx="8" fill="#ffffff"/>
                      <text x="320" y="120" textAnchor="middle" fontSize="16" fontWeight="bold" fill="#3DDC84">1.39€</text>
                    </g>
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>

      <style>{`
        @keyframes blob {
          0%, 100% {
            transform: translate(0, 0) scale(1);
          }
          33% {
            transform: translate(30px, -50px) scale(1.1);
          }
          66% {
            transform: translate(-20px, 20px) scale(0.9);
          }
        }
        .animate-blob {
          animation: blob 7s infinite;
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        .animation-delay-4000 {
          animation-delay: 4s;
        }
      `}</style>
    </section>
  )
}

export default Hero
