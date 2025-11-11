import { Button } from '@/components/ui/button';

export function HeroSection() {
  return (
    <section id="home" className="flex min-h-[60vh] flex-col items-center justify-center text-center">
      <div className="space-y-4">
        <h1 className="font-headline text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
          Crafting Digital Excellence
        </h1>
        <p className="mx-auto max-w-[700px] text-lg text-foreground/80 md:text-xl">
          Welcome to my portfolio. I am a passionate developer specializing in creating modern, responsive, and user-friendly web applications. Explore my work and see how I can bring your ideas to life.
        </p>
      </div>
      <div className="mt-8">
        <a href="#projects">
          <Button size="lg" className="bg-primary hover:bg-primary/90">
            View My Work
          </Button>
        </a>
      </div>
    </section>
  );
}
