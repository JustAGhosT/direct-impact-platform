import { useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "@/components/ui/command";
import { Check, ChevronsUpDown, PlusCircle, Trash2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { useToast } from "@/hooks/use-toast";

interface ShippingProfileFormProps {
  organizationId: string;
  onComplete: () => void;
}

const countryList = [
  { value: "US", label: "United States" },
  { value: "CA", label: "Canada" },
  { value: "GB", label: "United Kingdom" },
  { value: "DE", label: "Germany" },
  { value: "FR", label: "France" },
  { value: "UA", label: "Ukraine" },
  // Add more countries as needed
];

export default function ShippingProfileForm({ organizationId, onComplete }: ShippingProfileFormProps) {
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [profileName, setProfileName] = useState("Default Shipping Profile");
  const [zones, setZones] = useState([{ id: Date.now(), name: "Domestic", countries: ["US"], rates: [{ id: Date.now(), name: "Standard", price: "5.00" }] }]);

  // Zone management
  const addZone = () => setZones([...zones, { id: Date.now(), name: "", countries: [], rates: [] }]);
  const removeZone = (id: number) => setZones(zones.filter(z => z.id !== id));
  const updateZone = (id: number, field: string, value: string[] | string) => {
    setZones(zones.map(z => z.id === id ? { ...z, [field]: value } : z));
  };

  // Rate management
  const addRate = (zoneId: number) => {
    const newZones = zones.map(z => {
      if (z.id === zoneId) {
        return { ...z, rates: [...z.rates, { id: Date.now(), name: "", price: "" }] };
      }
      return z;
    });
    setZones(newZones);
  };
  const removeRate = (zoneId: number, rateId: number) => {
    setZones(zones.map(z => z.id === zoneId ? { ...z, rates: z.rates.filter(r => r.id !== rateId) } : z));
  };
    const updateRate = (zoneId: number, rateId: number, field: string, value: string) => {
    setZones(zones.map(z => z.id === zoneId ? { ...z, rates: z.rates.map(r => r.id === rateId ? { ...r, [field]: value } : r) } : z));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      // 1. Create the shipping profile
      const { data: profile, error: profileError } = await supabase
        .from("shipping_profiles")
        .insert({ organization_id: organizationId, name: profileName })
        .select()
        .single();
      if (profileError) throw profileError;

      // 2. Create zones and rates for the profile
      for (const zone of zones) {
        const { data: newZone, error: zoneError } = await supabase
          .from("shipping_zones")
          .insert({ shipping_profile_id: profile.id, name: zone.name, countries: zone.countries })
          .select()
          .single();
        if (zoneError) throw zoneError;

        const ratesToInsert = zone.rates.map(rate => ({
          shipping_zone_id: newZone.id,
          name: rate.name,
          price: Math.round(parseFloat(rate.price) * 100), // Store in cents
        }));
        const { error: rateError } = await supabase.from("shipping_rates").insert(ratesToInsert);
        if (rateError) throw rateError;
      }

      toast({
        title: "Success!",
        description: "Shipping profile created successfully.",
      });
      onComplete();
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'An error occurred';
      toast({
        title: "Save Failed",
        description: errorMessage,
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
     <Card className="w-full max-w-4xl border-border/50 shadow-elegant">
      <CardHeader>
        <CardTitle>Create Shipping Profile</CardTitle>
        <CardDescription>Define where you ship and how much you charge. This can be updated later.</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-8">
          <div className="space-y-2">
            <Label htmlFor="profileName">Profile Name</Label>
            <Input id="profileName" value={profileName} onChange={(e) => setProfileName(e.target.value)} placeholder="e.g., Global Shipping" />
          </div>

          <div className="space-y-4">
            {zones.map((zone, zIndex) => (
              <div key={zone.id} className="border rounded-lg p-4 space-y-4">
                <div className="flex justify-between items-center">
                  <h3 className="text-lg font-medium">Shipping Zone #{zIndex + 1}</h3>
                  <Button variant="ghost" size="icon" onClick={() => removeZone(zone.id)}><Trash2 className="w-4 h-4" /></Button>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Zone Name</Label>
                    <Input value={zone.name} onChange={(e) => updateZone(zone.id, 'name', e.target.value)} placeholder="e.g., North America" />
                  </div>
                  <div className="space-y-2">
                    <Label>Countries</Label>
                    <MultiSelect countries={countryList} selected={zone.countries} onChange={(selected) => updateZone(zone.id, 'countries', selected)} />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label>Shipping Rates</Label>
                  {zone.rates.map((rate) => (
                    <div key={rate.id} className="flex items-center gap-2">
                      <Input placeholder="Rate Name (e.g., Standard)" value={rate.name} onChange={(e) => updateRate(zone.id, rate.id, 'name', e.target.value)} />
                      <Input type="number" placeholder="Price (USD)" value={rate.price} onChange={(e) => updateRate(zone.id, rate.id, 'price', e.target.value)} />
                      <Button variant="ghost" size="icon" onClick={() => removeRate(zone.id, rate.id)}><Trash2 className="w-4 h-4 text-destructive" /></Button>
                    </div>
                  ))}
                  <Button variant="outline" size="sm" onClick={() => addRate(zone.id)}><PlusCircle className="w-4 h-4 mr-2" />Add Rate</Button>
                </div>
              </div>
            ))}
            <Button variant="secondary" onClick={addZone}><PlusCircle className="w-4 h-4 mr-2" />Add Shipping Zone</Button>
          </div>

          <Button type="submit" className="w-full" disabled={loading}>
            {loading ? "Saving..." : "Save Shipping Profile & Continue"}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}

// MultiSelect Component for Countries
function MultiSelect({ countries, selected, onChange }: { countries: {value: string, label: string}[], selected: string[], onChange: (selected: string[]) => void }) {
    const [open, setOpen] = useState(false);

    const handleSelect = (value: string) => {
        const newSelected = selected.includes(value) ? selected.filter(s => s !== value) : [...selected, value];
        onChange(newSelected);
    };

    return (
        <Popover open={open} onOpenChange={setOpen}>
            <PopoverTrigger asChild>
                <Button variant="outline" role="combobox" aria-expanded={open} className="w-full justify-between">
                    <span className="truncate">
                        {selected.length > 0 ? selected.map(s => countries.find(c => c.value === s)?.label).join(', ') : "Select countries..."}
                    </span>
                    <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                </Button>
            </PopoverTrigger>
            <PopoverContent className="w-[--radix-popover-trigger-width] p-0">
                <Command>
                    <CommandInput placeholder="Search country..." />
                    <CommandList>
                        <CommandEmpty>No country found.</CommandEmpty>
                        <CommandGroup>
                            {countries.map((country) => (
                                <CommandItem key={country.value} onSelect={() => handleSelect(country.value)}>
                                    <Check className={cn("mr-2 h-4 w-4", selected.includes(country.value) ? "opacity-100" : "opacity-0")} />
                                    {country.label}
                                </CommandItem>
                            ))}
                        </CommandGroup>
                    </CommandList>
                </Command>
            </PopoverContent>
        </Popover>
    );
}
