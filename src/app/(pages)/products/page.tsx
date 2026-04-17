import { ProductsResponse } from "@/app/Interfaces/productInterface";
import React from "react";
import { Card } from "@/components/ui/card";
import Image from "next/image";
import { Star, Search } from "lucide-react";
import Link from "next/link";
import AddToCart from "@/components/AddToCart/AddToCart";
import { cn } from "@/lib/utils";
import { getServerSession } from "next-auth";
import { authOptions } from "@/auth";
import { formatCurrency } from "@/Helpers/foramtCurrency";
import ProductCard from "@/components/ProductCard/ProductCard";

export default async function Products() {
  const response = await fetch(`${process.env.API_URL}/products`);
  const data: ProductsResponse = await response.json();
const session = await getServerSession(authOptions);

  return (
    <div className="mx-auto max-w-7xl px-3 sm:px-6 lg:px-8 py-6 sm:py-10">
      <div className="relative overflow-hidden rounded-3xl border border-zinc-200 bg-white p-5 sm:p-7 shadow-sm">
        <div className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-violet-500/10 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-28 -left-24 h-72 w-72 rounded-full bg-blue-500/10 blur-3xl" />
        <div className="relative flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              <span className="text-xs font-medium text-zinc-600">
                New arrivals updated daily
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-zinc-900">
              Products
            </h1>
            <p className="text-sm text-zinc-600">
              Explore top brands, best prices, and trending categories.
            </p>
            <div className="flex flex-wrap gap-2 pt-2">
              <span className="rounded-full border border-zinc-200 bg-zinc-900 px-3 py-1 text-xs font-semibold text-white shadow-sm">
                All
              </span>
              {["Best sellers", "Deals", "New"].map((t) => (
                <span
                  key={t}
                  className="rounded-full border border-zinc-200 bg-white px-3 py-1 text-xs font-medium text-zinc-700
                  hover:bg-zinc-50 transition">
                  {t}
                </span>
              ))}
            </div>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-end">
            <div className="relative w-full sm:w-85">
              <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 size-4 text-zinc-500" />
              <input
                placeholder="Search products..."
                className="w-full h-11 rounded-2xl border border-zinc-200 bg-white pl-9 pr-3 text-sm text-zinc-800 outline-none
                placeholder:text-zinc-400 focus:ring-2 focus:ring-violet-200 focus:border-violet-300 transition"/>
            </div>
            <div className="inline-flex items-center gap-2 h-11 px-4 rounded-2xl border border-zinc-200 bg-white text-sm font-semibold text-zinc-800 shadow-sm">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              {data.data.length} Products
            </div>
          </div>
        </div>
      </div>
      <div className="mt-6 sm:mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        {data.data.map((product) => {
          const rating = Math.round(product.ratingsAverage || 0);
          const discountPct =
            product.priceAfterDiscount && product.price
              ? Math.max(
                0,
                Math.round(((product.price - product.priceAfterDiscount) / product.price) * 100)
              )
              : 0;
          return (


            <ProductCard key={product._id} product={product} />
          );
        })}
      </div>
    </div>
  );
}
