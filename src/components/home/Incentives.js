const incentives = [
  {
    name: 'Envío gratuito',
    imageSrc: '/free-shipping.svg',
    description: 'En realidad no es gratis, simplemente lo incluimos en el precio de los productos. Alguien lo está pagando, y no somos nosotros.',
  },
  {
    name: 'Garantía de 10 años',
    imageSrc: '/warranty.svg',
    description: 'Si se rompe en los primeros 10 años lo reemplazaremos. Después de eso, estarás por tu cuenta.',
  },
  {
    name: 'Intercambios',
    imageSrc: '/exchanges.svg',
    description: 'Si no te gusta, intercámbialo con uno de tus amigos por algo suyo. Pero no nos lo envíes aquí.',
  },
]
  
  export default function Incentivos() {
  return (
    <div className="bg-gray-50">
      <div className="mx-auto max-w-7xl py-24 sm:px-2 sm:py-32 lg:px-4">
        <div className="mx-auto max-w-2xl px-4 lg:max-w-none">
          <div className="max-w-3xl">
            <h2 className="text-4xl font-bold tracking-tight text-gray-900">
              Construimos nuestro negocio en el servicio al cliente
            </h2>
            <p className="mt-4 text-gray-500">
              Al menos al principio, pero luego nos dimos cuenta de que podríamos ganar mucho más dinero si dejáramos de preocuparnos por eso. Nuestra nueva estrategia es escribir un montón de cosas que se ven realmente bien en los titulares, luego aclarar en la letra pequeña pero esperar que la gente no lo lea realmente.
            </p>
          </div>
            <div className="mt-16 grid grid-cols-1 gap-y-10 gap-x-8 lg:grid-cols-3">
              {incentives.map((incentive) => (
                <div key={incentive.name} className="sm:flex lg:block">
                  <div className="sm:flex-shrink-0">
                    <img className="h-16 w-16" src={incentive.imageSrc} alt="" />
                  </div>
                  <div className="mt-4 sm:mt-0 sm:ml-6 lg:mt-6 lg:ml-0">
                    <h3 className="text-sm font-medium text-gray-900">{incentive.name}</h3>
                    <p className="mt-2 text-sm text-gray-500">{incentive.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    )
  }