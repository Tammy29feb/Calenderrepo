import Image from "next/image";
import Link from "next/link";
import logo from "@/public/photo.svg";
import { DashboardLinks } from "../components/DashboardLinks";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Menu, Paintbrush } from "lucide-react";
import { ThemeToggle } from "../components/ThemeToggle";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { auth, signOut } from "../lib/auth";
import { requireUser } from "../lib/hooks";
import prisma from "../lib/db";
import { redirect } from "next/navigation";
import { Toaster } from "@/components/ui/sonner";
import { changeTheme } from "../action";

const themes = [
  { name: "orange", value: "theme-orange", color: "#f97316", borderColor: "#ea580c" },
  { name: "red", value: "theme-red", color: "#ef4444", borderColor: "#dc2626" },
  { name: "blue", value: "theme-blue", color: "#3b82f6", borderColor: "#2563eb" },
  { name: "green", value: "theme-green", color: "#22c55e", borderColor: "#16a34a" },
  { name: "purple", value: "theme-purple", color: "#a855f7", borderColor: "#9333ea" },
  { name: "pink", value: "theme-pink", color: "#ec4899", borderColor: "#db2777" },
  { name: "yellow", value: "theme-yellow", color: "#eab308", borderColor: "#ca8a04" },
];

async function getData(userId: string) {
  const data = await prisma.user.findUnique({
    where: {
      id: userId,
    },
    select: {
      userName: true,
      grantId: true
    },
  });

  if (!data?.userName) {
    return redirect("/onboarding");
  }

  if (!data?.grantId) {
    return redirect("/onboarding/grantId");
  }
  return data;
}

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await requireUser();
  const data = await getData(session.user?.id as string);
  
  return (
    <>
      <div className="min-h-screen w-full grid md:grid-cols-[220px_1fr] lg:grid-cols-[280px_1fr]">
        <div className="hidden md:block border-r bg-muted/40">
          <div className="flex h-full max-h-screen flex-col gap-2">
            <div className="flex h-14 items-center border-b px-4 lg:h-[60px] lg:px-6">
              <Link href={"/"} className="flex items-center gap-2">
                <Image src={logo} alt="logo" className="size-8" />
                <p className="text-xl font-bold">
                Meet<span className="text-primary">Mate</span>
                </p>
              </Link>
            </div>

            <div className="flex-1">
              <nav className="grid items-start px-2 lg:px-4">
                <DashboardLinks />
              </nav>
            </div>
          </div>
        </div>
        
        <div className="flex flex-col">
          <header className="flex h-14 lg:h-[60px] px-4 lg:px-6 items-center gap-4 bg-muted/40 border-b">
            <Sheet>
              <SheetTrigger asChild>
                <Button
                  className="md:hidden shrink-0"
                  size={"icon"}
                  variant={"outline"}
                >
                  <Menu className="size-5" />
                </Button>
              </SheetTrigger>

              <SheetContent side={"left"} className="flex flex-col">
                <nav className="grid gap-2 mt-10">
                  <DashboardLinks />
                </nav>
              </SheetContent>
            </Sheet>

            <div className="ml-auto flex items-center gap-x-4">
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="secondary" className="flex items-center gap-2">
                    <Paintbrush className="h-4 w-4" />
                    <span>Theme</span>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56">
                  <DropdownMenuLabel>Select Theme</DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  {themes.map((theme) => (
                    <DropdownMenuItem key={theme.value} asChild>
                      <form action={changeTheme} className="w-full">
                        <input type="hidden" name="theme" value={theme.value} />
                        <button
                          type="submit"
                          className="w-full flex items-center gap-3 px-2 py-1.5 hover:bg-accent rounded"
                        >
                          <div 
                            className="h-5 w-5 rounded-full border"
                            style={{
                              backgroundColor: theme.color,
                              borderColor: theme.borderColor
                            }}
                          />
                          <span className="capitalize font-medium">{theme.name}</span>
                        </button>
                      </form>
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>

              <ThemeToggle />

              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant={"secondary"}
                    size={"icon"}
                    className="rounded-full"
                  >
                    <img
                      src={session?.user?.image as string}
                      alt="imageProfile"
                      width={20}
                      height={20}
                      className="w-full h-full rounded-full"
                    />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuLabel>My Account</DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem asChild>
                    <Link href={"/dashboard/settings"}>Settings</Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <form
                      className="w-full"
                      action={async () => {
                        "use server";
                        await signOut();
                      }}
                    >
                      <button className="w-full text-left">Log out</button>
                    </form>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </header>
          
          <main className="flex flex-1 flex-col gap-4 p-4 lg:gap-6 lg:p-6">
            {children}
          </main>
        </div>
      </div>

      <Toaster richColors closeButton />
    </>
  );
}