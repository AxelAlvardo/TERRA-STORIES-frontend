const STEPS = [
  { id: 1, title: "Crea tu cuenta", description: "Regístrate en nuestra plataforma web para comenzar a participar de forma segura." },
  { id: 2, title: "Reporta un problema", description: "Sube una foto, agrega la ubicación y categoriza el tipo de problema ambiental." },
  { id: 3, title: "Impacta tu comunidad", description: "Tus reportes son validados por otros ciudadanos y llegan a las autoridades." },
];

export default function HowItWorks() {
  return (
    <section className="bg-white py-24 sm:py-32">
      <div className="container mx-auto px-6 lg:px-8">
        <div className="max-w-2xl animate-in fade-in slide-in-from-bottom-4 duration-1000 ease-out fill-mode-both">
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            Cómo funciona
          </h2>
          <p className="mt-4 text-lg text-gray-600">
            Tres pasos simples para hacer la diferencia en El Salvador.
          </p>
        </div>

        <div className="mx-auto mt-16 max-w-7xl">
          <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-3">
            {STEPS.map((step) => (
              <div key={step.id} className="relative flex flex-col gap-6 p-4 rounded-xl hover:bg-gray-50/50 transition-all duration-300 group animate-in fade-in slide-in-from-bottom-4 duration-700 delay-200 fill-mode-both">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-green-600 text-xl font-bold text-white transition-transform duration-300 group-hover:scale-105 group-hover:bg-green-700 shadow-sm">
                  {step.id}
                </div>
                
                <div className="flex flex-col gap-2">
                  <h3 className="text-xl font-bold text-gray-900">
                    {step.title}
                  </h3>
                  <p className="text-base leading-7 text-gray-600">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}