import { Button } from "@/components/ui/button";

const stats = [
  { id: 1, name: "Denuncias registradas", value: "2,847" },
  { id: 2, name: "Municipios activos", value: "15" },
  { id: 3, name: "Ciudadanos participando", value: "892" },
];

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-white min-h-[90vh] flex flex-col justify-center py-16 sm:py-24">
      <div className="container mx-auto px-6 lg:px-8 w-full">
        <div className="mx-4 sm:mx-10 max-w-5xl text-left">
 
          <div className="mb-8 flex justify-left animate-in fade-in slide-in-from-top-4 duration-700 ease-out fill-mode-both">
            <span className="rounded-full bg-orange-100 px-3 py-1 text-sm font-semibold leading-6 text-orange-600 ring-1 ring-inset ring-orange-600/10">
              Acción ambiental ciudadana
            </span>
          </div>
 
          <div className="animate-in fade-in slide-in-from-bottom-6 duration-1000 delay-150 ease-out fill-mode-both">
            <h1 className="font-bold tracking-tight text-gray-900 text-5xl sm:text-7xl leading-[1.1]">
              <span>Tu voz importa.</span>
              <br />
              <span className="text-green-600 block sm:inline">
                El ambiente necesita{" "}
              </span>
              <span className="text-gray-900">tu denuncia.</span>
            </h1>
          </div>
 
          <p className="mt-6 max-w-2xl text-lg leading-8 text-gray-600 animate-in fade-in slide-in-from-bottom-4 duration-1000 delay-300 ease-out fill-mode-both">
            Reporta basureros clandestinos, baches y problemas ambientales 
            <br className="hidden sm:block" />
            en El Salvador. Cada denuncia nos acerca a un país más limpio.
          </p>
 
          <div className="mt-10 flex items-center justify-left gap-x-6 animate-in fade-in slide-in-from-bottom-4 duration-1000 delay-500 ease-out fill-mode-both">
            <Button 
              size="lg" 
              className="bg-green-600 hover:bg-green-700 text-white px-8 transition-all duration-200 active:scale-95 hover:scale-105 hover:shadow-lg hover:shadow-green-600/20"
            >
              Comenzar ahora
            </Button>
            <Button 
              variant="outline" 
              size="lg" 
              className="px-8 border-gray-300 transition-all duration-200 active:scale-95 hover:scale-105 hover:bg-gray-50"
            >
              Ver mapa
            </Button>
          </div>
        </div>
 
        <div className="mt-16 grid grid-cols-1 gap-y-10 border-t border-gray-100 py-10 sm:grid-cols-3 mx-4 sm:mx-10">
          {stats.map((stat, index) => {
            const delays = ["delay-700", "delay-900", "delay-1000"];
            
            return (
              <div 
                key={stat.id} 
                className={`flex flex-col items-center p-6 rounded-xl transition-all duration-300 
                  hover:bg-gray-50/70 group cursor-default
                  animate-in fade-in slide-in-from-left-6 duration-700 ${delays[index]} fill-mode-both ${
                  index === 1 ? 'sm:border-x sm:border-gray-100' : ''
                }`}
              >
                <p className="text-3xl font-bold tracking-tight text-gray-900 transition-all duration-300 ease-out group-hover:text-green-600 group-hover:scale-110">
                  {stat.value}
                </p>
                <p className="text-base leading-6 text-gray-600 font-medium mt-2">
                  {stat.name}
                </p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}