import Image from "next/image";

export default function Home() {
  return (
    <main className="flex flex-col items-center justify-center min-h-screen p-8">
      <div className="text-center">
        <h1 className="text-6xl font-bold tracking-tight text-foreground sm:text-8xl">
          Elegance in Simplicity
        </h1>
        <p className="mt-6 text-lg leading-8 text-foreground/80">
          Discover the beauty of minimalist design and intuitive user experiences.
        </p>
        <div className="mt-10 flex items-center justify-center gap-x-6">
          <a
            href="#"
            className="rounded-md bg-foreground px-3.5 py-2.5 text-sm font-semibold text-background shadow-sm transition-transform duration-300 hover:scale-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
          >
            Get started
          </a>
          <a href="#" className="text-sm font-semibold leading-6 text-foreground/90 transition-transform duration-300 hover:scale-105">
            Learn more <span aria-hidden="true">→</span>
          </a>
        </div>
      </div>
    </main>
  );
}
