const steps = [
  {
    number: '1',
    title: 'Descarga la App',
    description: 'Instala GasCompare gratis desde Google Play Store en tu dispositivo Android.',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
      </svg>
    )
  },
  {
    number: '2',
    title: 'Activa tu Ubicación',
    description: 'Permite que la app acceda a tu GPS para encontrar gasolineras cercanas.',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    )
  },
  {
    number: '3',
    title: 'Compara Precios',
    description: 'Visualiza en tiempo real los precios de gasolina y diesel de todas las estaciones.',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
      </svg>
    )
  },
  {
    number: '4',
    title: 'Ahorra Dinero',
    description: '¡Listo! Navega a la gasolinera más barata y empieza a ahorrar en cada repostaje.',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 10h4.764a2 2 0 011.789 2.894l-3.5 7A2 2 0 0115.263 21h-4.017c-.163 0-.326-.02-.485-.06L7 20m7-10V5a2 2 0 00-2-2h-.095c-.5 0-.905.405-.905.905 0 .714-.211 1.412-.608 2.006L7 11v9m7-10h-2M7 20H5a2 2 0 01-2-2v-6a2 2 0 012-2h2.5" />
      </svg>
    )
  }
]

const HowItWorks = () => {
  return (
    <section className="py-12 sm:py-16 md:py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="text-center mb-10 sm:mb-12 md:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-3 sm:mb-4">
            Tan fácil como <span className="text-primary-600">1, 2, 3</span>
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-gray-600 max-w-2xl mx-auto">
            Empieza a ahorrar en minutos. Nuestro proceso es simple e intuitivo.
          </p>
        </div>

        <div className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-2 gap-6 sm:gap-8 lg:gap-12">
            {steps.map((step, index) => (
              <div
                key={index}
                className="relative flex gap-4 sm:gap-6 group"
              >
                {/* Number Circle */}
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 rounded-full bg-gradient-to-br from-primary-500 to-primary-700 text-white flex items-center justify-center text-xl sm:text-2xl font-bold shadow-lg group-hover:scale-110 transition-transform duration-300">
                    {step.number}
                  </div>
                </div>

                {/* Content */}
                <div className="flex-1 pt-1 sm:pt-2">
                  <div className="flex items-center gap-2 sm:gap-3 mb-2 sm:mb-3">
                    <div className="text-primary-600 [&>svg]:w-6 [&>svg]:h-6 sm:[&>svg]:w-7 sm:[&>svg]:h-7 md:[&>svg]:w-8 md:[&>svg]:h-8">
                      {step.icon}
                    </div>
                    <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-gray-900">{step.title}</h3>
                  </div>
                  <p className="text-sm sm:text-base text-gray-600 leading-relaxed">{step.description}</p>
                </div>

                {/* Connector line (desktop only) */}
                {index < steps.length - 1 && index % 2 === 1 && (
                  <div className="hidden lg:block absolute top-20 left-8 w-0.5 h-full bg-gradient-to-b from-primary-300 to-transparent"></div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Benefits banner */}
        <div className="mt-12 sm:mt-16 md:mt-20 bg-gradient-to-r from-primary-50 to-accent-50 rounded-2xl sm:rounded-3xl p-6 sm:p-8 md:p-12">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8 text-center">
            <div>
              <div className="text-3xl sm:text-4xl font-bold text-primary-600 mb-1 sm:mb-2">100%</div>
              <div className="text-sm sm:text-base text-gray-700 font-medium">Gratis</div>
            </div>
            <div>
              <div className="text-3xl sm:text-4xl font-bold text-primary-600 mb-1 sm:mb-2">+11.000</div>
              <div className="text-sm sm:text-base text-gray-700 font-medium">Estaciones en toda España</div>
            </div>
            <div>
              <div className="text-3xl sm:text-4xl font-bold text-primary-600 mb-1 sm:mb-2">Tiempo Real</div>
              <div className="text-sm sm:text-base text-gray-700 font-medium">Datos actualizados al instante</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default HowItWorks
