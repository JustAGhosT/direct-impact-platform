import { Link } from "react-router-dom";
import { ShoppingCart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import useCartStore from "@/stores/cartStore";

export default function CartBadge() {
  const { getTotalItems } = useCartStore();
  const totalItems = getTotalItems();

  return (
    <Button variant="outline" size="icon" asChild className="relative">
      <Link to="/checkout">
        <ShoppingCart className="h-5 w-5" />
        {totalItems > 0 && (
          <Badge 
            variant="destructive" 
            className="absolute -top-2 -right-2 h-5 w-5 flex items-center justify-center p-0 text-xs"
          >
            {totalItems}
          </Badge>
        )}
      </Link>
    </Button>
  );
}
