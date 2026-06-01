"use client";
import { Button } from "@/components/ui/button";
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
import { useActionState } from "react";
import { OnboardingAction } from "../action";
import { useForm } from "@conform-to/react";
import { parseWithZod } from "@conform-to/zod";
import { onboardingSchema } from "../lib/zodSchema";
import { SubmitButton } from "../components/SubmitButton";

export default function OnboardingRoute() {
  const [lastResult, action] = useActionState(OnboardingAction, undefined);
  const [form, fields] = useForm({
    lastResult,
    onValidate({ formData }) {
      return parseWithZod(formData, {
        schema: onboardingSchema,
        
      });
    },
    shouldValidate: "onBlur",
    shouldRevalidate: "onInput",
  });

  return (
    <div className="min-h-screen w-screen flex items-center justify-center">
      <Card>
        <CardHeader>
          <CardTitle>
            Welcome to Cal<span className="text-primary">Munna</span>
          </CardTitle>
          <CardDescription>
            We need the following information to set up your profile !!
          </CardDescription>
        </CardHeader>

        <form id={form.id} onSubmit={form.onSubmit} action={action} noValidate>
          <CardContent className="grid gap-y-5">
            <div className="flex flex-col gap-y-2">
              <Label>Full Name</Label>
              <Input
                name={fields.fullName.name}
                defaultValue={fields.fullName.initialValue}
                key={fields.fullName.key}
                placeholder="Munna Kumar"
              />
              <p className="text-red-500 text-sm">{fields.fullName.errors}</p>
            </div>

            <div className="flex flex-col gap-y-2">
              <Label>Username</Label>
              <div className="flex rounded-md">
                <span className="inline-flex items-center rounded-l-md px-3 border border-r-0 border-muted bg-muted text-sm text-muted-foreground">
                  Munna.com
                </span>
                <Input
                  key={fields.userName.key}
                  name={fields.userName.name}
                  defaultValue={fields.userName.initialValue}
                  placeholder="munna123"
                  className="rounded-l-none"
                />
              
              </div>
              <p className="text-red-500 text-sm">{fields.userName.errors}</p>
            </div>
          </CardContent>

          <CardFooter>
           <SubmitButton text={"Submit"} className="w-full"/>
          </CardFooter>
        </form>
      </Card>
    </div>
  );
}
