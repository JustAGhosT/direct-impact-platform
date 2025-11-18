import { useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Wallet, Landmark } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface PayoutMethodFormProps {
  organizationId: string;
  onComplete: () => void;
}

export default function PayoutMethodForm({ organizationId, onComplete }: PayoutMethodFormProps) {
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [method, setMethod] = useState("crypto");
  const [walletAddress, setWalletAddress] = useState("");
  const [network, setNetwork] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      let details = {};
      if (method === "crypto") {
        details = { address: walletAddress, network: network };
      } else {
        // In a real application, this would involve a Stripe integration
        // For now, we'll just simulate it.
        details = { token: "simulated_stripe_token" };
      }

      const { error } = await supabase.from("payout_methods").insert({
        organization_id: organizationId,
        method_type: method,
        details: details,
      });

      if (error) throw error;

      toast({
        title: "Success!",
        description: "Payout method connected successfully.",
      });
      onComplete();
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'An error occurred';
      toast({
        title: "Connection Failed",
        description: errorMessage,
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="w-full max-w-2xl border-border/50 shadow-elegant">
      <CardHeader className="text-center space-y-2">
        <div className="mx-auto w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-2">
          {method === "crypto" ? <Wallet className="w-6 h-6 text-primary" /> : <Landmark className="w-6 h-6 text-primary" />}
        </div>
        <CardTitle className="text-2xl">Connect Payout Method</CardTitle>
        <CardDescription>
          Choose how you would like to receive your funds.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Tabs value={method} onValueChange={setMethod} className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="crypto">Crypto Wallet</TabsTrigger>
            <TabsTrigger value="bank">Bank Account</TabsTrigger>
          </TabsList>
          <TabsContent value="crypto">
            <form onSubmit={handleSubmit} className="space-y-6 pt-4">
              <div className="space-y-2">
                <Label htmlFor="walletAddress">Wallet Address *</Label>
                <Input id="walletAddress" placeholder="0x..." required value={walletAddress} onChange={(e) => setWalletAddress(e.target.value)} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="network">Network *</Label>
                <Input id="network" placeholder="e.g., Ethereum, Polygon" required value={network} onChange={(e) => setNetwork(e.target.value)} />
              </div>
              <Button type="submit" className="w-full" disabled={loading}>
                {loading ? "Connecting..." : "Connect Wallet"}
              </Button>
            </form>
          </TabsContent>
          <TabsContent value="bank">
             <form onSubmit={handleSubmit} className="space-y-6 pt-4">
               <div className="space-y-2">
                <Label>Bank Account Details</Label>
                <div className="border rounded-md p-4 bg-muted/50 text-center">
                  <p className="text-sm text-muted-foreground">
                    Secure bank connection powered by Stripe.
                  </p>
                  <Button variant="outline" className="mt-4" type="submit" disabled={loading}>
                    {loading ? "Connecting..." : "Connect with Stripe"}
                  </Button>
                </div>
              </div>
            </form>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}
