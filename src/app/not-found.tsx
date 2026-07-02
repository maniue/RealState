import Link from "next/link";
import { Building2, Home, Search } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="grid min-h-screen place-items-center bg-secondary/30 px-4">
      <div className="text-center">
        <span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-primary text-primary-foreground">
          <Building2 className="h-7 w-7" />
        </span>
        <p className="mt-8 font-display text-7xl font-semibold text-primary">
          404
        </p>
        <h1 className="mt-2 font-display text-2xl font-semibold tracking-tight">
          This page has moved out
        </h1>
        <p className="mx-auto mt-2 max-w-md text-muted-foreground">
          The page you&apos;re looking for doesn&apos;t exist or has been
          relocated. Let&apos;s get you back home.
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <Button asChild>
            <Link href="/">
              <Home /> Back home
            </Link>
          </Button>
          <Button asChild variant="outline">
            <Link href="/properties">
              <Search /> Browse properties
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
