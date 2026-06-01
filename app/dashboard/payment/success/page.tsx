// app/payment/success/page.tsx
import { CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function PaymentSuccessPage() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-background px-4">
      <div className="bg-card shadow-xl rounded-2xl p-8 max-w-md text-center">
        <CheckCircle className="text-green-500 w-16 h-16 mx-auto mb-4" />
        <h1 className="text-2xl font-semibold mb-2">Payment Successful</h1>
        <p className="text-muted-foreground mb-6">
          Thank you for your purchase. Your payment was processed successfully.
        </p>
        <Button variant="default" size="lg" asChild>
          <a href="/">Go to Dashboard</a>
        </Button>
      </div>
    </div>
  );
}
