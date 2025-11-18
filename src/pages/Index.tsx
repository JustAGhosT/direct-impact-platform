import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import CartBadge from "@/components/CartBadge";
import { 
  ArrowRight, 
  Shield, 
  Zap, 
  Globe, 
  TrendingUp, 
  Heart,
  Package,
  Truck,
  DollarSign,
  CheckCircle2
} from "lucide-react";
import { Link } from "react-router-dom";

const Index = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-background via-accent/20 to-background">
      {/* Header */}
      <header className="border-b border-border/50 bg-background/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <nav className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Heart className="h-8 w-8 text-primary fill-primary" />
              <span className="text-2xl font-bold bg-gradient-to-r from-primary to-primary-light bg-clip-text text-transparent">
                DirectImpact
              </span>
            </div>
            <div className="flex items-center gap-4">
              <Button variant="ghost" asChild className="hidden md:inline-flex">
                <Link to="/how-it-works">How It Works</Link>
              </Button>
              <Button variant="ghost" asChild className="hidden md:inline-flex">
                <Link to="/organizations">For Organizations</Link>
              </Button>
              <CartBadge />
              <Button variant="outline" asChild>
                <Link to="/auth">Sign In</Link>
              </Button>
              <Button variant="hero" asChild className="hidden sm:inline-flex">
                <Link to="/auth">Get Started</Link>
              </Button>
            </div>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-20 text-center">
        <Badge className="mb-6 bg-primary/10 text-primary border-primary/20 hover:bg-primary/20">
          100% Direct • Zero Middleman • Full Transparency
        </Badge>
        <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-foreground via-primary to-foreground bg-clip-text text-transparent leading-tight">
          Merch That Makes
          <br />
          <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            Real Impact
          </span>
        </h1>
        <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
          Launch a branded merch store where 100% of proceeds go directly to the cause. 
          Every order tracked, every dollar visible, from checkout to delivery.
        </p>
        <div className="flex gap-4 justify-center flex-wrap">
          <Button variant="hero" size="lg" className="gap-2" asChild>
            <Link to="/auth">Launch Your Store <ArrowRight className="h-5 w-5" /></Link>
          </Button>
          <Button variant="outline" size="lg" asChild>
            <Link to="/demo">View Demo Store</Link>
          </Button>
        </div>

        {/* Trust Indicators */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
          {[
            { value: "$2.4M+", label: "Directly Transferred" },
            { value: "50K+", label: "Orders Fulfilled" },
            { value: "99.8%", label: "On-Time Delivery" },
            { value: "100%", label: "To The Cause" },
          ].map((stat, i) => (
            <div key={i} className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-primary mb-1">{stat.value}</div>
              <div className="text-sm text-muted-foreground">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* How It Works */}
      <section className="container mx-auto px-4 py-20">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4">Crystal Clear Process</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            From design to delivery, every step is transparent and automated
          </p>
        </div>

        <div className="grid md:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {[
            {
              icon: Package,
              title: "Create Store",
              description: "Launch in 10 minutes. Add products, set pricing, connect wallet.",
              color: "text-primary",
            },
            {
              icon: DollarSign,
              title: "Fan Purchases",
              description: "Checkout shows exact fund split: item, shipping, taxes, proceeds.",
              color: "text-primary",
            },
            {
              icon: Zap,
              title: "Instant Payout",
              description: "100% of proceeds transfer directly to your wallet or bank.",
              color: "text-secondary",
            },
            {
              icon: Truck,
              title: "Track Everything",
              description: "Real-time updates from print to doorstep with full audit trail.",
              color: "text-success",
            },
          ].map((step, i) => (
            <Card key={i} className="p-6 hover:shadow-lg transition-shadow">
              <div className={`h-12 w-12 rounded-lg bg-gradient-to-br from-primary/10 to-primary/5 flex items-center justify-center mb-4`}>
                <step.icon className={`h-6 w-6 ${step.color}`} />
              </div>
              <h3 className="text-xl font-semibold mb-2">{step.title}</h3>
              <p className="text-muted-foreground text-sm">{step.description}</p>
            </Card>
          ))}
        </div>
      </section>

      {/* Trust Features */}
      <section className="bg-gradient-to-b from-muted/30 to-background py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Built on Trust</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Transparency isn't optional—it's the foundation
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {[
              {
                icon: Shield,
                title: "Zero Platform Fees",
                description: "No cuts, no hidden charges. 100% of net proceeds go directly to the organization, every single order.",
                features: ["Instant per-order payouts", "Full audit trail", "Crypto & fiat support"],
              },
              {
                icon: Globe,
                title: "End-to-End Visibility",
                description: "Track every dollar and every package from checkout to delivery with real-time updates.",
                features: ["Payment transparency", "Shipping tracking", "Exception handling"],
              },
              {
                icon: TrendingUp,
                title: "Compliance Built-In",
                description: "KYC, AML, export controls, and copyright verification automated for peace of mind.",
                features: ["Automated screening", "Asset registry", "Sanctions compliance"],
              },
            ].map((feature, i) => (
              <Card key={i} className="p-8 hover:shadow-xl transition-shadow">
                <div className="h-14 w-14 rounded-xl bg-gradient-to-br from-primary to-primary-light flex items-center justify-center mb-6">
                  <feature.icon className="h-7 w-7 text-primary-foreground" />
                </div>
                <h3 className="text-2xl font-semibold mb-3">{feature.title}</h3>
                <p className="text-muted-foreground mb-6">{feature.description}</p>
                <ul className="space-y-2">
                  {feature.features.map((item, j) => (
                    <li key={j} className="flex items-center gap-2 text-sm">
                      <CheckCircle2 className="h-4 w-4 text-success flex-shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Social Proof */}
      <section className="container mx-auto px-4 py-20">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-12">Trusted by Creators & Causes</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: "Ukraine Relief Fund",
                role: "Humanitarian Aid",
                quote: "The transparency gives our donors confidence. They see exactly where their support goes.",
                raised: "$487K",
              },
              {
                name: "Creator Campaign",
                role: "YouTube Community",
                quote: "My audience loves knowing 100% goes to the cause. Setup took literally 10 minutes.",
                raised: "$215K",
              },
              {
                name: "Emergency Response",
                role: "International NGO",
                quote: "Real-time payouts mean we can respond to crises immediately. Game changer.",
                raised: "$892K",
              },
            ].map((testimonial, i) => (
              <Card key={i} className="p-6 text-left hover:shadow-lg transition-shadow">
                <div className="flex items-center gap-3 mb-4">
                  <div className="h-12 w-12 rounded-full bg-gradient-to-br from-primary to-secondary" />
                  <div>
                    <div className="font-semibold">{testimonial.name}</div>
                    <div className="text-sm text-muted-foreground">{testimonial.role}</div>
                  </div>
                </div>
                <p className="text-sm text-muted-foreground mb-4 italic">"{testimonial.quote}"</p>
                <Badge variant="secondary" className="bg-success/10 text-success border-success/20">
                  {testimonial.raised} raised
                </Badge>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4 py-20">
        <Card className="max-w-4xl mx-auto p-12 text-center bg-gradient-to-br from-primary/5 via-accent to-secondary/5 border-primary/20">
          <h2 className="text-4xl font-bold mb-4">Ready to Make Direct Impact?</h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            Join creators and organizations building trust through transparency. 
            Launch your store in minutes, not days.
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Button variant="hero" size="lg" className="gap-2">
              Start For Free <ArrowRight className="h-5 w-5" />
            </Button>
            <Button variant="outline" size="lg">
              Schedule a Demo
            </Button>
          </div>
          <p className="text-sm text-muted-foreground mt-6">
            No platform fees • Instant setup • 24/7 support
          </p>
        </Card>
      </section>

      {/* Footer */}
      <footer className="border-t border-border/50 bg-muted/30 py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Heart className="h-6 w-6 text-primary fill-primary" />
                <span className="font-bold text-lg">DirectImpact</span>
              </div>
              <p className="text-sm text-muted-foreground">
                Transparent merch platform for creators and causes.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Platform</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link to="/how-it-works" className="hover:text-primary transition-colors">How It Works</Link></li>
                <li><Link to="/pricing" className="hover:text-primary transition-colors">Pricing</Link></li>
                <li><Link to="/demo" className="hover:text-primary transition-colors">Demo Store</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">For You</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link to="/creators" className="hover:text-primary transition-colors">Creators</Link></li>
                <li><Link to="/organizations" className="hover:text-primary transition-colors">Organizations</Link></li>
                <li><Link to="/supporters" className="hover:text-primary transition-colors">Supporters</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Resources</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link to="/docs" className="hover:text-primary transition-colors">Documentation</Link></li>
                <li><Link to="/support" className="hover:text-primary transition-colors">Support</Link></li>
                <li><Link to="/compliance" className="hover:text-primary transition-colors">Compliance</Link></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-border/50 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
            <p>© 2024 DirectImpact. Built with trust.</p>
            <div className="flex gap-6">
              <Link to="/privacy" className="hover:text-primary transition-colors">Privacy</Link>
              <Link to="/terms" className="hover:text-primary transition-colors">Terms</Link>
              <Link to="/security" className="hover:text-primary transition-colors">Security</Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
