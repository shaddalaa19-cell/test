"use client"
import React, { useState } from 'react'
import {Heart} from"../ui/button";
import { CardFooter } from './ui/card';
import { Button } from './ui/button';
import { Loader2, ShoppingCart } from 'lucide-react';
import {CartResponse} from "../Interfaces/CartInterfaces";
import toast from 'react-hot-toast/headless';
import { addToCartAction } from '@/actions/addtoCart.action';



export default function AddToCart({productId}:{productId:string}) {
     const [isLoading, setLoading] = useState(false);
    async function addproductCart() {
        setLoading(true);
        try{
            const data:CartResponse = await addToCartAction(productId);
        if (data.status === 'success') {
            toast.success(data.message);
        }
    }catch (error){
        console.log("Error adding product to cart", error);
    }
    setLoading(false);
    }
  return<>
        <CardFooter className='gap-2'>
            <Button disabled={isLoading} onClick={addproductCart} className='grow'>
                {isLoading?<Loader2 className="animate-spin"/>: <ShoppingCart/>}AddToCart</Button>
            {/* <Heart/> */}
        </CardFooter>
  </>
}
