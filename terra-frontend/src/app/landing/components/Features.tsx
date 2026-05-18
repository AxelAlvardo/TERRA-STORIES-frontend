import { MapPin, AlertTriangle, Activity, ShieldCheck, Users, Landmark } from "lucide-react";

const FEATURES = [
  { name: "Ubicación precisa", description: "Reporta con coordenadas GPS exactas. Tu ubicación se captura automáticamente.", icon: MapPin },
  { name: "Categorías claras", description: "Clasifica tu reporte: basureros, baches, pilas de basura o contaminación.", icon: AlertTriangle },
  { name: "Seguimiento real", description: "Mantente al estado de cada reporte desde tu aplicación web.", icon: Activity },
  { name: "Privacidad garantizada", description: "Reporta anónimamente sin exponer tu identidad si lo prefieres.", icon: ShieldCheck },
  { name: "Comunidad activa", description: "Valida reportes de otros ciudadanos y aumenta el impacto.", icon: Users },
  { name: "Información a gobiernos", description: "Los reportes llegan a autoridades locales para acción inmediata.", icon: Landmark },
];

export default function Features() {
  return (
    <section className="bg-gray-50 py-24 sm:py-32">
      <div className="container mx-auto px-6 lg:px-8">
         
        <div className="max-w-2xl text-left animate-in fade-in slide-in-from-bottom-4 duration-1000 ease-out fill-mode-both">
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            Diseñado para ti
          </h2>
          <p className="mt-4 text-lg leading-8 text-gray-600">
            Una plataforma web simple pero poderosa para reportar y rastrear problemas ambientales en tiempo real.
          </p>
        </div>

        <div className="mx-auto mt-16 max-w-7xl sm:mt-20 lg:mt-24 lg:max-w-none">
          <dl className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-12 sm:gap-y-16 lg:max-w-none lg:grid-cols-3">
            {FEATURES.map((feature) => (
              <div 
                key={feature.name} 
                className="flex flex-col bg-white p-8 rounded-2xl shadow-sm ring-1 ring-gray-200/50 transition-all duration-300 ease-in-out hover:-translate-y-1.5 hover:shadow-md hover:ring-green-600/20 group animate-in fade-in slide-in-from-bottom-4 duration-500 delay-150 fill-mode-both"
              >
                <dt className="flex items-center gap-x-3 text-base font-semibold text-gray-900">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-green-50 transition-colors duration-300 group-hover:bg-green-600">
                    <feature.icon className="h-6 w-6 text-green-600 transition-colors duration-300 group-hover:text-white" />
                  </div>
                  {feature.name}
                </dt>
                <dd className="mt-4 flex flex-auto flex-col text-base leading-7 text-gray-600">
                  <p className="flex-auto">{feature.description}</p>
                </dd>
              </div>
            ))}
          </dl>
        </div>

      </div>
    </section>
  );
}