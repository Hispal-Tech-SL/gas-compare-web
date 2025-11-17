import { QRCodeSVG } from 'qrcode.react'

const Download = () => {
  const playStoreUrl = 'https://play.google.com/store/apps/details?id=com.gasfinder.app'

  return (
    <section id="download" className="py-20 bg-gradient-to-br from-primary-600 via-primary-700 to-primary-800 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-96 h-96 bg-white rounded-full filter blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-accent-400 rounded-full filter blur-3xl"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Left side - Text content */}
            <div className="text-white">
              <h2 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
                ¡Descarga GasCompare ahora!
              </h2>
              <p className="text-xl text-primary-100 mb-8 leading-relaxed">
                Únete a miles de usuarios que ya están ahorrando dinero en cada repostaje.
                Disponible gratis en Google Play Store.
              </p>

              <div className="space-y-4 mb-8">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/>
                    </svg>
                  </div>
                  <span className="text-lg">Instalación rápida y sencilla</span>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/>
                    </svg>
                  </div>
                  <span className="text-lg">Sin registros ni datos personales</span>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/>
                    </svg>
                  </div>
                  <span className="text-lg">Actualizaciones automáticas</span>
                </div>
              </div>

              <a
                href={playStoreUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 bg-white text-primary-700 px-8 py-4 rounded-full font-bold text-lg shadow-2xl hover:shadow-3xl transform hover:-translate-y-1 transition-all duration-300 group"
              >
                <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M3,20.5V3.5C3,2.91 3.34,2.39 3.84,2.15L13.69,12L3.84,21.85C3.34,21.6 3,21.09 3,20.5M16.81,15.12L6.05,21.34L14.54,12.85L16.81,15.12M20.16,10.81C20.5,11.08 20.75,11.5 20.75,12C20.75,12.5 20.53,12.9 20.18,13.18L17.89,14.5L15.39,12L17.89,9.5L20.16,10.81M6.05,2.66L16.81,8.88L14.54,11.15L6.05,2.66Z" />
                </svg>
                Descargar en Google Play
                <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </a>
            </div>

            {/* Right side - QR Code */}
            <div className="flex flex-col items-center justify-center">
              <div className="bg-white p-8 rounded-3xl shadow-2xl">
                <div className="mb-6 text-center">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">Escanea el código QR</h3>
                  <p className="text-gray-600">Descarga directa desde tu móvil</p>
                </div>

                <div className="bg-gradient-to-br from-primary-50 to-accent-50 p-6 rounded-2xl">
                  <QRCodeSVG
                    value={playStoreUrl}
                    size={256}
                    level="H"
                    includeMargin={true}
                    className="w-full h-auto"
                  />
                </div>

                <div className="mt-6 flex items-center justify-center gap-2 text-gray-600">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
                  </svg>
                  <span className="text-sm">Apunta con tu cámara</span>
                </div>
              </div>

              <div className="mt-6 text-center">
                <p className="text-primary-100 text-sm">
                  Compatible con Android 7.0 o superior
                </p>
              </div>
            </div>
          </div>

          {/* Additional info */}
          <div className="mt-16 pt-12 border-t border-white/20">
            <div className="grid md:grid-cols-3 gap-8 text-center text-white">
              <div>
                <div className="text-3xl font-bold mb-2">v1.8.0</div>
                <div className="text-primary-100">Última versión</div>
              </div>
              <div>
                <div className="text-3xl font-bold mb-2">4.5★</div>
                <div className="text-primary-100">Valoración media</div>
              </div>
              <div>
                <div className="text-3xl font-bold mb-2">&lt;10MB</div>
                <div className="text-primary-100">Tamaño de descarga</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Download
