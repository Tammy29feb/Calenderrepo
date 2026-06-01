// import { notFound, redirect } from "next/navigation";
// import { auth } from "../lib/auth";
// import { requireUser } from "../lib/hooks";
// import prisma from "../lib/db";
// import { EmptyState } from "../components/EmptyState";
// import { Button } from "@/components/ui/button";
// import Link from "next/link";
// import {
//   ExternalLink,
//   Link2,
//   Pen,
//   Pencil,
//   Settings,
//   Trash,
//   User2,
// } from "lucide-react";
// import { Switch } from "@/components/ui/switch";
// import { ButtonGroup } from "@/components/ui/ButtonGroup";
// import {
//   DropdownMenu,
//   DropdownMenuContent,
//   DropdownMenuGroup,
//   DropdownMenuItem,
//   DropdownMenuLabel,
//   DropdownMenuSeparator,
//   DropdownMenuTrigger,
// } from "@/components/ui/dropdown-menu";
// import { CopyLinkMenuItem } from "../components/CopyLinkMenuItem";

// async function getData(userId: string) {
//   const data = await prisma.user.findUnique({
//     where: {
//       id: userId,
//     },
//     select: {
//       userName: true,
//       eventType: {
//         select: {
//           id: true,
//           active: true,
//           title: true,
//           url: true,
//           duration: true,
//         },
//       },
//     },
//   });

//   if (!data) {
//     return notFound();
//   }
//   return data;
// }

// export default async function DashboardPage() {
//   const session = await requireUser();
//   const data = await getData(session.user?.id as string);
//   return (
//     <>
//       {data.eventType.length === 0 ? (
//         <EmptyState
//           title="No Event Types Created Yet"
//           description="Get started by setting up your first event type. This will allow people to schedule meetings with you based on your availability."
//           buttonText="Create New Event Type"
//           href="/dashboard/new"
//         />
//       ) : (
//         <>
//           <div className="flex items-center justify-between px-2">
//             <div className="hidden sm:grid gap-y-1">
//               <h1 className="text-3xl md:text-4xl font-semibold">Event Type</h1>
//               <p className="text-muted-foreground">
//                 Create and manage your event types right here
//               </p>
//             </div>

//             <Button asChild>
//               <Link href={"/dashboard/new"}>Create New Event</Link>
//             </Button>
//           </div>

//           <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
//             {data.eventType.map((item) => (
//               <div
//                 className="overflow-hidden shadow rounded-lg border relative"
//                 key={item.id}
//               >
//                 <div className="absolute top-2 right-2">
//                   <DropdownMenu>
//                     <DropdownMenuTrigger asChild>
//                       <Button variant={"outline"} size={"icon"}>
//                         <Settings className="size-4" />
//                       </Button>
//                     </DropdownMenuTrigger>
//                     <DropdownMenuContent align="end">
//                       <DropdownMenuLabel>Event</DropdownMenuLabel>
//                       <DropdownMenuSeparator />
//                       <DropdownMenuGroup>
//                         <DropdownMenuItem asChild>
//                           <Link href={`/${data.userName}/${item.url}`}>
//                             <ExternalLink className="mr-2 size-4" />
//                             Preview
//                           </Link>
//                         </DropdownMenuItem>
//                         <CopyLinkMenuItem
//                         meetingUrl={`${process.env.NEXT_PUBLIC_URL}/${data.userName}/${item.url}`}
//                       />
//                       <DropdownMenuItem asChild>
//                         <Link href={`/dashboard/event/${item.id}`}>
//                           <Pen className="mr-2 h-4 w-4" />
//                           <span>Edit</span>
//                         </Link>
//                       </DropdownMenuItem>
//                     </DropdownMenuGroup>
//                     <DropdownMenuSeparator />
//                     <DropdownMenuItem asChild>
//                       <Link href={`/dashboard/event/${item.id}/delete`}>
//                         <Trash className="mr-2 h-4 w-4" />
//                         <span>Delete</span>
//                       </Link>
//                     </DropdownMenuItem>
//                   </DropdownMenuContent>
//                 </DropdownMenu>
//                 </div>
//                 <Link href={"/"} className="flex items-center p-5">
//                   <div className="flex-shrink-0">
//                     <User2 className="size-6" />
//                   </div>

//                   <div className="ml-5 w-0 flex-1">
//                     <dl>
//                       <dt className="text-sm font-medium text-muted-foreground">
//                         {item.duration} Minutes Meeting
//                       </dt>

//                       <dd className="text-lg font-medium">{item.title}</dd>
//                     </dl>
//                   </div>
//                 </Link>

//                 <div className="bg-muted px-5 py-3 justify-between items-center flex">
//                   <Switch />
//                   <Button>Edit Event</Button>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </>
//       )}
//     </>
//   );
// }

import { notFound } from "next/navigation";
import { requireUser } from "../lib/hooks";
import prisma from "../lib/db";
import { EmptyState } from "../components/EmptyState";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ExternalLink, Pen, Settings, Trash, User2, Clock } from "lucide-react";
import { Switch } from "@/components/ui/switch";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { CopyLinkMenuItem } from "../components/CopyLinkMenuItem";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

async function getData(userId: string) {
  const data = await prisma.user.findUnique({
    where: {
      id: userId,
    },
    select: {
      userName: true,
      eventType: {
        select: {
          id: true,
          active: true,
          title: true,
          url: true,
          duration: true,
          description: true,
        },
      },
    },
  });

  if (!data) {
    return notFound();
  }
  return data;
}

export default async function DashboardPage() {
  const session = await requireUser();
  const data = await getData(session.user?.id as string);
  
  return (
    <div className="container mx-auto px-4 py-8">
      {data.eventType.length === 0 ? (
        <EmptyState
          title="No Event Types Created Yet"
          description="Get started by setting up your first event type. This will allow people to schedule meetings with you based on your availability."
          buttonText="Create New Event Type"
          href="/dashboard/new"
        />
      ) : (
        <>
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
            <div>
              <h1 className="text-3xl font-bold tracking-tight">Event Types</h1>
              <p className="text-muted-foreground mt-2">
                Create and manage your event types
              </p>
            </div>
            <Button asChild>
              <Link href="/dashboard/new" className="shrink-0">
                + New Event Type
              </Link>
            </Button>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {data.eventType.map((item) => (
              <Card key={item.id} className="hover:shadow-lg transition-shadow">
                <CardHeader className="relative">
                  <div className="absolute top-4 right-4">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon" className="h-8 w-8">
                          <Settings className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end" className="w-48">
                        <DropdownMenuLabel>Actions</DropdownMenuLabel>
                        <DropdownMenuSeparator />
                        <DropdownMenuGroup>
                          <DropdownMenuItem asChild>
                            <Link href={`/${data.userName}/${item.url}`} className="flex items-center">
                              <ExternalLink className="mr-2 h-4 w-4" />
                              Preview
                            </Link>
                          </DropdownMenuItem>
                          <CopyLinkMenuItem
                            meetingUrl={`${process.env.NEXT_PUBLIC_URL}/${data.userName}/${item.url}`}
                          />
                          <DropdownMenuItem asChild>
                            <Link href={`/dashboard/event/${item.id}`} className="flex items-center">
                              <Pen className="mr-2 h-4 w-4" />
                              Edit
                            </Link>
                          </DropdownMenuItem>
                        </DropdownMenuGroup>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem asChild>
                          <Link href={`/dashboard/event/${item.id}/delete`} className="flex items-center text-red-600">
                            <Trash className="mr-2 h-4 w-4" />
                            Delete
                          </Link>
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="bg-primary/10 p-3 rounded-full">
                      <User2 className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <CardTitle className="text-lg">{item.title}</CardTitle>
                      <CardDescription className="mt-1 flex items-center gap-2">
                        <Clock className="h-4 w-4" />
                        {item.duration} min
                      </CardDescription>
                    </div>
                  </div>
                </CardHeader>
                
                {item.description && (
                  <CardContent>
                    <p className="text-sm text-muted-foreground line-clamp-2">
                      {item.description}
                    </p>
                  </CardContent>
                )}
                
                <CardFooter className="flex justify-between items-center border-t pt-4">
                  <div className="flex items-center space-x-2">
                    <Switch id="active-mode" checked={item.active} />
                    <label htmlFor="active-mode" className="text-sm font-medium">
                      {item.active ? 'Active' : 'Inactive'}
                    </label>
                  </div>
                  <Button asChild variant="outline" size="sm">
                    <Link href={`/dashboard/event/${item.id}`}>
                      Manage
                    </Link>
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </>
      )}
    </div>
  );
}