import { Watch } from "lucide-react";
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
      <section className="mx-auto flex w-full max-w-(--breakpoint-md) flex-col items-center gap-6 px-4 py-20 text-center sm:px-6 lg:py-28">
        <div className="flex size-16 items-center justify-center rounded-full border">
          <Watch className="size-8 text-primary" strokeWidth={1.5} />
        </div>

        <span className="rounded-full border px-3 py-1 text-xs font-medium uppercase tracking-widest text-muted-foreground">
          En cours de conception
        </span>

        <h1 className="text-3xl font-semibold tracking-tight text-foreground sm:text-5xl">
          Une micro-marque de montres prend vie
        </h1>

        <p className="max-w-xl text-lg text-muted-foreground">
          Nous concevons actuellement notre première montre : une pièce
          soignée, produite en petite série, où chaque détail compte. Le
          projet avance, et nous avons hâte de vous la présenter.
        </p>

        <Button size="lg" nativeButton={false} render={<Link href="/contact" />}>
          Nous contacter
        </Button>
      </section>

      <section className="mx-auto mb-20 grid w-full max-w-(--breakpoint-lg) gap-6 px-4 sm:grid-cols-3 sm:px-6">
        {STEPS.map((step, i) => (
          <div key={step.title} className="flex flex-col gap-2 rounded-xl border p-6">
            <span className="text-sm font-medium text-muted-foreground">
              0{i + 1}
            </span>
            <h2 className="text-lg font-semibold text-foreground">{step.title}</h2>
            <p className="text-sm text-muted-foreground">{step.text}</p>
          </div>
        ))}
      </section>
    </div>
  );
}
