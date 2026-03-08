import { ProductsResponse } from '@/Interfaces/productInterface';
import AddToCart from '@/components/AddToCart';
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Heart, Link, Star, StarHalf } from 'lucide-react';
import Image from 'next/image';
import React from 'react'

export default async function products() {
  const Response = await fetch('https://ecommerce.routemisr.com/api/v1/products');
  const data: ProductsResponse = await Response.json();

  return <>
    <h1>products</h1>
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4">
      {data.data.map((product) => <div key={product.id} className='p-2'>
        <Card className='overflow-hidden pt-0'>
          <Link href={'/products/' + product.id}>
            <div className='-m-1 -mt-6'>
              <Image src={product.imageCover} alt={product.title} width={200} height={150} className='relative z-20 w-full object-cover' />
            </div>
            <CardHeader className='mt-2'>
              <CardTitle>{product.brand.name}</CardTitle>
              <CardDescription className='line-clamp-1'>{product.title}</CardDescription>
              <CardAction>{product.category.name}</CardAction>
            </CardHeader>
            <CardContent >
              <div className='flex gap-2'>
                <div className="flex">
                  <Star className='text-amber-400 fill-amber-400' fill="true" />
                  <Star className='text-amber-400 fill-amber-400' fill="true" />
                  <Star className='text-amber-400 fill-amber-400' fill="true" />
                  <Star className='text-amber-400 fill-amber-400' fill="true" />
                  <StarHalf className='text-amber-400 fill-amber-400' fill="true" />
                </div>
                <p>{product.ratingsAverage}</p>
              </div>
              <p>{product.price}EGP</p>
            </CardContent>
          </Link>
          <AddToCart productId={product.id}/>
        </Card>
      </div>)}
    </div>
  </>
}