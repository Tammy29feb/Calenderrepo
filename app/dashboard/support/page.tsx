import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { SubmitButton } from "@/app/components/SubmitButton";
import { CreateSubscription } from "@/app/action";

export default function PricingPage() {
  const plans = [
    {
      name: "Basic",
      price: "₹0",
      period: "month",
      features: [
        "Up to 5 projects",
        "Basic analytics",
        "Email support",
        "Community access"
      ],
      cta: "Get Started",
      popular: false
    },
    {
      name: "Pro",
      price: "₹999",
      period: "month",
      features: [
        "Up to 20 projects",
        "Advanced analytics",
        "Priority email support",
        "API access"
      ],
      cta: "Upgrade Now",
      popular: true
    },
    {
      name: "Enterprise",
      price: "Custom",
      period: "",
      features: [
        "Unlimited projects",
        "Advanced analytics",
        "24/7 dedicated support",
        "Custom integrations",
        "Personalized onboarding"
      ],
      cta: "Contact Sales",
      popular: false
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Pricing Plans</h1>
          <p className="text-xl text-gray-600">
            Choose the perfect plan for your needs
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <Card
              key={index}
              className={`p-6 rounded-lg shadow-md ${plan.popular ? "border-2 border-blue-500" : "border border-gray-200"}`}
            >
              <div className="flex flex-col h-full">
                {plan.popular && (
                  <Badge className="mb-4 self-center bg-blue-500 text-white">
                    Most Popular
                  </Badge>
                )}
                <h2 className="text-2xl font-bold text-gray-900 mb-2">
                  {plan.name}
                </h2>
                <div className="mb-6">
                  <span className="text-4xl font-bold text-gray-900">
                    {plan.price}
                  </span>
                  {plan.period && (
                    <span className="text-gray-600">/{plan.period}</span>
                  )}
                </div>
                <ul className="space-y-3 mb-8 flex-grow">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-center">
                      <svg
                        className="h-5 w-5 text-green-500 mr-2"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          d="M5 13l4 4L19 7"
                        ></path>
                      </svg>
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>
              <form action={CreateSubscription}>
                <SubmitButton text="Upgrad Now"/>
              </form>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}