"use client";

import Image from "next/image";
import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const product = {
  name: "Galaxy S26 Ultra 5G",
  brand: "Samsung",
  sku: "Samsung-4680",
  productCode: "AGL32043",
  availability: "in stock",

  colors: [
    { color: "Black", price: 119999 },
    { color: "Violet", price: 129999 },
  ],

  variants: [
    {
      id: "v1",
      ram: "12GB",
      storage: "256GB",
      cashPrice: 119999,
      regularPrice: 123500,
    },
    {
      id: "v2",
      ram: "12GB",
      storage: "512GB",
      cashPrice: 129999,
      regularPrice: 133500,
    },
    {
      id: "v3",
      ram: "16GB",
      storage: "1TB",
      cashPrice: 144999,
      regularPrice: 149500,
    },
  ],

  images: [
    "/products/s26-black.jpg",
    "/products/s26-violet.jpg",
    "/products/s26-pink.jpg",
  ],
};

export default function ProductDetailsPage() {
  const [selectedVariant, setSelectedVariant] = useState(product.variants[0]);
  const [selectedColor, setSelectedColor] = useState(product.colors[0]);

  return (
    <div className="container mx-auto px-4 py-10">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
        {/* LEFT SIDE */}
        <div>
          <Card className="overflow-hidden rounded-2xl">
            <CardContent className="p-0">
              <Image
                src={product.images[0]}
                alt={product.name}
                width={700}
                height={700}
                className="h-full w-full object-cover"
              />
            </CardContent>
          </Card>
        </div>

        {/* RIGHT SIDE */}
        <div>
          <Badge className="mb-4 capitalize">{product.availability}</Badge>

          <h1 className="text-4xl font-bold">{product.name}</h1>

          <p className="mt-2 text-muted-foreground">Brand: {product.brand}</p>

          <p className="text-muted-foreground">
            Product Code: {product.productCode}
          </p>

          <p className="text-muted-foreground">SKU: {product.sku}</p>

          {/* ================= VARIANTS ================= */}
          <div className="mt-8">
            <h3 className="mb-4 text-lg font-semibold">Storage Variant</h3>

            <div className="flex flex-wrap gap-4">
              {product.variants.map((variant) => (
                <Card
                  key={variant.id}
                  onClick={() => setSelectedVariant(variant)}
                  className={`cursor-pointer rounded-xl border p-4 transition hover:border-black ${
                    selectedVariant.id === variant.id
                      ? "border-black bg-gray-100"
                      : ""
                  }`}
                >
                  <CardContent className="p-0">
                    <h4 className="font-semibold">
                      {variant.ram}/{variant.storage}
                    </h4>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* ================= COLORS ================= */}
          <div className="mt-8">
            <h3 className="mb-4 text-lg font-semibold">Available Colors</h3>

            <div className="flex flex-wrap gap-3">
              {product.colors.map((color) => (
                <Button
                  key={color.color}
                  variant="outline"
                  className={`rounded-full ${
                    selectedColor.color === color.color
                      ? "bg-black text-white"
                      : ""
                  }`}
                  onClick={() => setSelectedColor(color)}
                >
                  {color.color}
                </Button>
              ))}
            </div>
          </div>

          {/* ================= PRICE (DYNAMIC BOTH) ================= */}
          <div className="mt-6">
            <p className="text-3xl font-bold text-primary">
              ৳
              {(
                selectedVariant.cashPrice +
                selectedColor.price -
                119999
              ).toLocaleString()}
            </p>

            <p className="text-sm text-muted-foreground line-through">
              ৳
              {(
                selectedVariant.regularPrice +
                selectedColor.price -
                119999
              ).toLocaleString()}
            </p>
          </div>

          {/* ACTION BUTTON */}
          <div className="mt-10 flex gap-4">
            <Button size="lg" className="rounded-xl">
              Add To Cart
            </Button>

            <Button size="lg" variant="secondary" className="rounded-xl">
              Buy Now
            </Button>
          </div>
        </div>
      </div>

      {/* TABS */}
      <div className="mt-16">
        <Tabs defaultValue="description">
          <TabsList>
            <TabsTrigger value="description">Description</TabsTrigger>
            <TabsTrigger value="specification">Specification</TabsTrigger>
            <TabsTrigger value="review">Reviews</TabsTrigger>
          </TabsList>

          <TabsContent value="description">
            <Card className="mt-4 rounded-2xl">
              <CardContent className="p-6">
                <p className="leading-8 text-muted-foreground">
                  Samsung Galaxy S26 Ultra 5G comes with flagship performance,
                  AMOLED display and premium camera system.
                </p>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
