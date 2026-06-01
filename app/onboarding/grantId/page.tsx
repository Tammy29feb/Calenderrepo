import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import VideoGift from "@/public/work-is-almost-over-happy.gif";
import { CalendarCheck2 } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function OnboardingrouteTwo() {
  return (
    <div className="min-h-screen w-screen flex items-center justify-center">
      <Card>
        <CardHeader>
          <CardTitle>You are almost Done !</CardTitle>
          <CardDescription>
            Review your schedule and confirm the final details before saving
            your calendar event.
          </CardDescription>
          <Image src={VideoGift} alt="almost" className="rounded-lg w-full" />
        </CardHeader>

        <CardContent>
            <Button asChild className="w-full">
                <Link href={"/api/auth"}>
                <CalendarCheck2 className="size-4 mr-2"/>
                Connect Calendar to your Account
                </Link>
            </Button>
        </CardContent>
      </Card>
    </div>
  );
}
