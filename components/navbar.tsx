import { Watch } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { NavMenu } from "@/components/nav-menu";
import { NavigationSheet } from "@/components/navigation-sheet";

const Navbar = () => {
  return (
    <nav className="h-16 bg-background">
      <div className="mx-auto flex h-full max-w-(--breakpoint-xl) items-center justify-between px-4 sm:px-6 lg:px-8 ">
        <Link href="/" aria-label="Accueil" className="flex items-center">
          <Watch className="size-7 text-primary" strokeWidth={1.75} />
        </Link>

        {/* Desktop Menu
        <NavMenu className="hidden md:block" />

        <div className="flex items-center gap-3">
          <Button className="hidden sm:inline-flex" variant="outline">
            Sign In
          </Button>
          <Button>Get Started</Button>

          <div className="md:hidden">
            <NavigationSheet />
          </div>
        </div> */}
      </div>
    </nav>
  );
};

export default Navbar;