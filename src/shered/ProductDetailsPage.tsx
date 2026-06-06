"use client";

import Image from "next/image";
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
    "Black",
    "Cobalt Violet",
    "Pink Gold",
    "Silver Shadow",
    "Sky Blue",
    "White",
  ],

  variants: [
    {
      ram: "12GB",
      storage: "256GB",
      cashPrice: 119999,
      regularPrice: 123500,
    },
    {
      ram: "12GB",
      storage: "512GB",
      cashPrice: 129999,
      regularPrice: 133500,
    },
    {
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

          {/* GALLERY */}
          <div className="mt-4 flex gap-4">
            {product.images.map((img, index) => (
              <Card
                key={index}
                className="cursor-pointer overflow-hidden rounded-xl border"
              >
                <CardContent className="p-0">
                  <Image
                    src={img}
                    alt="product"
                    width={120}
                    height={120}
                    className="h-24 w-24 object-cover"
                  />
                </CardContent>
              </Card>
            ))}
          </div>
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

          {/* VARIANTS */}
          <div className="mt-8">
            <h3 className="mb-4 text-lg font-semibold">Storage Variant</h3>

            <div className="flex flex-wrap gap-4">
              {product.variants.map((variant, index) => (
                <Card
                  key={index}
                  className="cursor-pointer rounded-xl border p-4 transition hover:border-black"
                >
                  <CardContent className="p-0">
                    <h4 className="font-semibold">
                      {variant.ram}/{variant.storage}
                    </h4>

                    <div className="mt-2">
                      <p className="text-2xl font-bold text-primary">
                        ৳{variant.cashPrice.toLocaleString()}
                      </p>

                      <p className="text-sm text-muted-foreground line-through">
                        ৳{variant.regularPrice.toLocaleString()}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* COLORS */}
          <div className="mt-8">
            <h3 className="mb-4 text-lg font-semibold">Available Colors</h3>

            <div className="flex flex-wrap gap-3">
              {product.colors.map((color, index) => (
                <Button key={index} variant="outline" className="rounded-full">
                  {color}
                </Button>
              ))}
            </div>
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
                  Samsung Galaxy S26 Ultra 5G comes with a premium AMOLED
                  display, flagship performance, advanced camera system, and
                  long-lasting battery life.
                </p>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="specification">
            <Card className="mt-4 rounded-2xl">
              <CardContent className="space-y-4 p-6">
                <div className="flex justify-between border-b pb-3">
                  <span>Display</span>
                  <span>6.9-inch AMOLED</span>
                </div>

                <div className="flex justify-between border-b pb-3">
                  <span>Processor</span>
                  <span>Snapdragon 8 Gen</span>
                </div>

                <div className="flex justify-between border-b pb-3">
                  <span>Battery</span>
                  <span>5000mAh</span>
                </div>

                <div className="flex justify-between border-b pb-3">
                  <span>Camera</span>
                  <span>200MP</span>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="review">
            <Card className="mt-4 rounded-2xl">
              <CardContent className="p-6">
                <p>No reviews yet.</p>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
