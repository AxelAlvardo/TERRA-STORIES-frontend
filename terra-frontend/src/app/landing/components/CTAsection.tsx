import { Button } from "@/components/ui/button";

export default function CTASection() {
  return (
    <section className="bg-green-700 py-24 sm:py-32">
      <div className="container mx-auto px-6 text-center lg:px-8">
         
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-1000 ease-out fill-mode-both">
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            El cambio comienza hoy
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-lg leading-8 text-green-100">
            Únete a miles de salvadoreños que cuidan su ambiente. <br className="hidden sm:block" />
            Comienza a reportar ahora mismo desde nuestra plataforma.
          </p>
        </div>
         
        <div className="mt-10 flex items-center justify-center gap-x-6 animate-in fade-in slide-in-from-bottom-4 duration-1000 delay-300 ease-out fill-mode-both">
          <Button 
            size="lg" 
            className="bg-white text-green-800 hover:bg-green-50 px-8 font-semibold transition-all duration-200 active:scale-95 hover:scale-105 hover:shadow-md"
          >
            Registrarse gratis
          </Button>
          <Button 
            size="lg" 
            className="bg-white text-green-800 hover:bg-green-50 px-8 font-semibold transition-all duration-200 active:scale-95 hover:scale-105 hover:shadow-md"
          >
            Saber más
          </Button>
        </div>
      </div>
    </section>
  );
}