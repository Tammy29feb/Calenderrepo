import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { CheckIcon } from "lucide-react"

export default function PricingPage() {
  const plans = [
    {
      name: "Starter",
      price: "$0",
      description: "Perfect for individuals getting started",
      features: [
        "5 projects",
        "10GB storage",
        "Basic analytics",
        "Email support",
        "Community access"
      ],
      cta: "Get Started"
    },
    {
      name: "Pro",
      price: "$15",
      description: "For growing teams and businesses",
      features: [
        "Unlimited projects",
        "100GB storage",
        "Advanced analytics",
        "Priority email support",
        "API access"
      ],
      popular: true,
      cta: "Upgrade Now"
    },
    {
      name: "Enterprise",
      price: "Custom",
      description: "For large scale organizations",
      features: [
        "Unlimited projects",
        "Unlimited storage",
        "Advanced analytics",
        "24/7 dedicated support",
        "Custom integrations",
        "SSO"
      ],
      cta: "Contact Sales"
    }
  ]

  return (
    <section className="py-12 md:py-24 lg:py-32 bg-gray-50 dark:bg-gray-900">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center space-y-4 mb-12">
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
            Simple, transparent pricing
          </h2>
          <p className="max-w-[700px] text-center text-gray-500 md:text-xl dark:text-gray-400">
            Choose the perfect plan for your needs. Start for free, upgrade when you're ready.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3 md:gap-8">
          {plans.map((plan, index) => (
            <Card 
              key={index} 
              className={`relative ${plan.popular ? "ring-2 ring-primary" : ""}`}
            >
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground text-xs font-medium px-3 py-1 rounded-full">
                  Most Popular
                </div>
              )}
              <CardHeader>
                <CardTitle className="text-2xl">{plan.name}</CardTitle>
                <div className="flex items-baseline gap-2">
                  <span className="text-4xl font-bold">{plan.price}</span>
                  {plan.price !== "Custom" && (
                    <span className="text-gray-500 dark:text-gray-400">/month</span>
                  )}
                </div>
                <p className="text-gray-500 dark:text-gray-400">{plan.description}</p>
              </CardHeader>
              <CardContent className="space-y-4">
                <ul className="space-y-2">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-center gap-2">
                      <CheckIcon className="h-4 w-4 text-green-500" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
              <CardFooter>
                <Button className="w-full" variant={plan.popular ? "default" : "outline"}>
                  {plan.cta}
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>

        <div className="mt-12 text-center text-sm text-gray-500 dark:text-gray-400">
          <p>Need something custom? Contact our sales team for enterprise solutions.</p>
        </div>
      </div>
    </section>
  )
}