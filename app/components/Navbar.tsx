"use client";

import Link from "next/link";
import { CalendarCheck } from "lucide-react";
import { Button } from "@/components/ui/button";

interface NavbarProps {
  onLoginClick: () => void;
}

export function Navbar({ onLoginClick }: NavbarProps) {
  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b">
      <div className="container flex items-center justify-between px-4 py-3">
        <Link href="/" className="flex items-center gap-3">
          <div className="flex items-center justify-center rounded-lg bg-primary p-2">
            <CalendarCheck className="h-5 w-5 text-white" />
          </div>
          <div className="flex flex-col">
          <span className="text-xl  text-primary">Effortless Coordination</span>
          </div>
        </Link>

        <div className="flex items-center gap-4">
          <Button variant="ghost" asChild>
            <Link href="/features" className="hidden sm:flex">
              Features
            </Link>
          </Button>
          <Button variant="ghost" asChild>
            <Link href="/pricing" className="hidden sm:flex">
              Pricing
            </Link>
          </Button>
          <Button onClick={onLoginClick}>
            Try for free
          </Button>
        </div>
      </div>
    </nav>
  );
}