"use client";
import { CreateEvenetTypeAction } from "@/app/action";
import { SubmitButton } from "@/app/components/SubmitButton";
import { eventTypeSchema } from "@/app/lib/zodSchema";
import { Button } from "@/components/ui/button";
import { ButtonGroup } from "@/components/ui/ButtonGroup";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { useForm } from "@conform-to/react";
import { parseWithZod } from "@conform-to/zod";
import Link from "next/link";
import { useState } from "react";
import { useFormState } from "react-dom";

type VideoCallProvider = "Zoom Meeting" | "Google Meet" | "Microsoft Teams";

export default function NewEventRoute() {
  const [activePlatform, setActivePlateform] =
    useState<VideoCallProvider>("Google Meet");

  const [lastResult, action] = useFormState(CreateEvenetTypeAction, undefined);
  const [form, fields] = useForm({
    lastResult,
    onValidate({ formData }) {
      return parseWithZod(formData, {
        schema: eventTypeSchema,
      });
    },
    shouldValidate: "onBlur",
    shouldRevalidate: "onInput",
  });

  return (
    <div className="w-full h-full flex flex-1 items-center justify-center">
      <Card>
        <CardHeader>
          <CardTitle>Create Meeting Type</CardTitle>
          <CardDescription>
            Set up different meeting options (like "Doctor Consultation" or "Job
            Interview") with custom durations and settings
          </CardDescription>

          <form
            id={form.id}
            onSubmit={form.onSubmit}
            action={action}
            noValidate
          >
            <CardContent className="flex flex-col gap-y-5">
              <div className="flex flex-col gap-y-2">
                <Label>Title</Label>
                <Input
                  key={fields.title.key}
                  name={fields.title.name}
                  defaultValue={fields.title.initialValue}
                  placeholder="30 Miniute meeting"
                />
                <p className="text-red-500 text-sm">{fields.title.errors}</p>
              </div>

              <div className="flex flex-col gap-y-2">
                <Label>URL Slug</Label>
                <div className="flex rounded-md">
                  <span className="inline-flex items-center px-3 rounded-l-md border-r-0 border-muted bg-muted text-sm text-muted-foreground">
                    Munna.com/
                  </span>
                  <Input
                    name={fields.url.name}
                    key={fields.url.key}
                    defaultValue={fields.url.initialValue}
                    placeholder="Example-url-1"
                    className="rounded-l-none"
                  />
                
                </div>
                <p className="text-red-500 text-sm">{fields.url.errors}</p>
              </div>

              <div className="flex flex-col gap-y-2">
                <Label>Description</Label>
                <Textarea
                  key={fields.description.key}
                  name={fields.description.name}
                  defaultValue={fields.description.initialValue}
                  placeholder="Meet me in this meeting to meet me"
                />
                <p className="text-red-500 text-sm">
                  {fields.description.errors}
                </p>
              </div>

              <div className="flex flex-col gap-y-2">
                <Label>Duration</Label>
                <Select
                  key={fields.duration.key}
                  name={fields.duration.name}
                  defaultValue={fields.duration.initialValue}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select duration" />
                  </SelectTrigger>

                  <SelectContent>
                    <SelectGroup>
                      <SelectLabel>Duration</SelectLabel>
                      <SelectItem value="15">15 Minutes</SelectItem>
                      <SelectItem value="30">30 Minutes</SelectItem>
                      <SelectItem value="45">45 Minutes</SelectItem>
                      <SelectItem value="60">1 Hour</SelectItem>
                    </SelectGroup>
                  </SelectContent>
                </Select>
                <p className="text-red-500 text-sm">{fields.duration.errors}</p>

              </div>

              <div className="grid gap-y-2">
                <Label>Video Call Provider</Label>
                <input
                  type="hidden"
                  name={fields.videoCallSoftware.name}
                  value={activePlatform}
                />
                <ButtonGroup>
                  <Button
                    type="button"
                    variant={
                      activePlatform === "Zoom Meeting"
                        ? "secondary"
                        : "outline"
                    }
                    onClick={() => setActivePlateform("Zoom Meeting")}
                    className="w-full"
                  >
                    Zoom
                  </Button>
                  <Button
                    type="button"
                    variant={
                      activePlatform === "Google Meet" ? "secondary" : "outline"
                    }
                    onClick={() => setActivePlateform("Google Meet")}
                    className="w-full"
                  >
                    Google Meet
                  </Button>
                  <Button
                    type="button"
                    variant={
                      activePlatform === "Microsoft Teams"
                        ? "secondary"
                        : "outline"
                    }
                    onClick={() => setActivePlateform("Microsoft Teams")}
                    className="w-full"
                  >
                    Microsoft Teams
                  </Button>
                </ButtonGroup>
                <p className="text-red-500 text-sm">{fields.videoCallSoftware.errors}</p>

              </div>
            </CardContent>
            <CardFooter className="flex justify-between w-full">
              <Button variant={"secondary"} asChild>
                <Link href={"/dashoard"}>Cancel</Link>
              </Button>

              <SubmitButton text="Create Event Type" />
            </CardFooter>
          </form>
        </CardHeader>
      </Card>
    </div>
  );
}
