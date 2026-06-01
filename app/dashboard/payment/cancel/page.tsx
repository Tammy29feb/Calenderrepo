// app/payment/cancel/page.tsx
import { XCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function PaymentCancelPage() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-background px-4">
      <div className="bg-card shadow-xl rounded-2xl p-8 max-w-md text-center">
        <XCircle className="text-red-500 w-16 h-16 mx-auto mb-4" />
        <h1 className="text-2xl font-semibold mb-2">Payment Cancelled</h1>
        <p className="text-muted-foreground mb-6">
          Your payment was not completed. You can try again if you wish.
        </p>
        <Button variant="outline" size="lg" asChild>
          <a href="/">Back to Dashboard</a>
        </Button>
      </div>
    </div>
  );
}
