const Footer = () => {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-black text-gray-300 py-8 sm:py-10 md:py-12 relative z-10">
      <div className="container mx-auto px-4 sm:px-6 relative z-20">
        {/* Brand */}
        <div className="mb-6 sm:mb-8">
          <div className="flex items-center gap-2 sm:gap-3 mb-3 sm:mb-4">
            <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl overflow-hidden shadow-lg flex-shrink-0 bg-black mix-blend-screen">
              <img src="/icon-192.png" alt="GasCompare" className="w-[140%] h-[140%] object-cover object-top relative top-[-5%] left-[-20%]" />
            </div>
            <div>
              <h3 className="text-xl sm:text-2xl font-bold text-white">GasCompare</h3>
              <p className="text-xs sm:text-sm text-gray-400">Ahorra en cada repostaje</p>
            </div>
          </div>
          <p className="text-sm sm:text-base text-gray-400 leading-relaxed max-w-md">
            La mejor aplicación para encontrar y comparar precios de gasolineras en España.
            Datos oficiales del Ministerio en tiempo real.
          </p>
        </div>

        {/* Bottom bar */}
        <div className="pt-6 sm:pt-8 border-t border-zinc-800">
          <div className="flex flex-col md:flex-row justify-between items-center gap-3 sm:gap-4">
            <p className="text-xs sm:text-sm text-zinc-500 text-center md:text-left">
              © {currentYear}{' '}
              <a
                href="https://hispal-tech.netlify.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#FFB038] transition-colors"
              >
                Hispal Tech SL
              </a>
              . Todos los derechos reservados.
            </p>
            <a
              href="https://play.google.com/store/apps/details?id=com.gasfinder.app"
              target="_blank"
              rel="noopener noreferrer"
              className="text-zinc-500 hover:text-[#FFB038] transition-colors"
              aria-label="Google Play"
            >
              <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M3,20.5V3.5C3,2.91 3.34,2.39 3.84,2.15L13.69,12L3.84,21.85C3.34,21.6 3,21.09 3,20.5M16.81,15.12L6.05,21.34L14.54,12.85L16.81,15.12M20.16,10.81C20.5,11.08 20.75,11.5 20.75,12C20.75,12.5 20.53,12.9 20.18,13.18L17.89,14.5L15.39,12L17.89,9.5L20.16,10.81M6.05,2.66L16.81,8.88L14.54,11.15L6.05,2.66Z" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
