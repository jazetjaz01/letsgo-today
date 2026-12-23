import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";

const STEPS = [
  {
    title: "Dessin",
    text: "Les premières esquisses du boîtier, du cadran et des aiguilles prennent forme.",
  },
  {
    title: "Prototypage",
    text: "Choix des matériaux, du mouvement et des finitions, testés pièce par pièce.",
  },
  {
    title: "Lancement",
    text: "Une première série limitée, pensée pour durer. Restez à l'écoute.",
  },
];

export default function Home() {
  return (
    <div className="flex flex-col items-center">
      <section className="mx-auto flex w-full max-w-(--breakpoint-lg) flex-col items-center gap-10 px-4 py-16 sm:px-6 md:flex-row md:gap-12 lg:gap-16 lg:py-24">
        <div className="w-full max-w-lg shrink-0 overflow-hidden rounded-3xl border border-black/10 shadow-sm md:w-96 lg:w-[30rem]">
          <Image
            src="/images/smart-watch.jpeg"
            alt="Croquis de la montre en cours de conception"
            width={1248}
            height={832}
            className="h-auto w-full"
            sizes="(max-width: 768px) 100vw, 480px"
            priority
          />
        </div>

        <div className="flex flex-col items-center gap-5 text-center md:items-start md:text-left">
          <span className="rounded-full border px-3 py-1 text-xs font-medium uppercase tracking-widest text-muted-foreground">
            En cours de conception
          </span>

          <h1 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
            Bienvenue à tous !
          </h1>

          <p className="max-w-xl text-base text-muted-foreground">
            Nous concevons actuellement une  montre : une pièce
            soignée, produite en petite série, où chaque détail compte. Le
            projet avance, et nous avons hâte de vous la présenter.
          </p>

          <Button size="lg" nativeButton={false} render={<Link href="/contact" />}>
            Nous contacter
          </Button>
        </div>
      </section>

      <section className="mx-auto mb-20 grid w-full max-w-(--breakpoint-lg) gap-6 px-4 sm:grid-cols-3 sm:px-6">
        {STEPS.map((step, i) => (
          <div key={step.title} className="flex flex-col gap-2 rounded-xl border p-6">
            <span className="text-xs font-medium text-muted-foreground">
              0{i + 1}
            </span>
            <h2 className="text-base font-semibold text-foreground">{step.title}</h2>
            <p className="text-sm text-muted-foreground">{step.text}</p>
          </div>
        ))}
      </section>
    </div>
  );
}
