import { useState, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function VendorDashboard() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    // Placeholder for fetching products from Saleor GraphQL
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    // TODO: Replace with real GraphQL query
    const dummy = [
      { id: 1, name: "Handmade Rug" },
      { id: 2, name: "Ceramic Tagine" }
    ];
    setProducts(dummy);
  };

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-3xl font-bold">Bienvenue Artisant</h1>

      <Card>
        <CardContent className="space-y-4 p-4">
          <h2 className="text-xl font-semibold">Vos Produits</h2>
          <ul className="space-y-2">
            {products.map((product) => (
              <li
                key={product.id}
                className="border rounded p-2 flex justify-between items-center"
              >
                <span>{product.name}</span>
                <Button variant="outline">Modifier</Button>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="p-4">
          <h2 className="text-xl font-semibold mb-2">Ajouter un produit</h2>
          <form className="flex gap-2">
            <Input placeholder="Nom du produit" />
            <Button>Ajouter</Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
