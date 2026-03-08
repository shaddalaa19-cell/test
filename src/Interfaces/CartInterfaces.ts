import { Brand, product } from '@/Interfaces/productInterface';
import { products } from '@/app/products/page';
import { Category, product, Subcategory, Brand } from './productInterface';

export interface CartResponse{
    status:string
    numOfCartItems:Number
    message?:string
    cartId:string
    data:Data
}

export interface Data {
    _id:string
    cartOwner:string
    products:CartItem[]
    createdAt:string
    updateAt:string
    _v:number
    totalCartprice:number
}

export interface CartItem {
    count:number
    _id:string
    product: product
    price:number
}
export interface product{
    Subcategory:Subcategory[]
    _id:string
    title:string
    quantity:number
    imageCover:string
    Category:Category
    brand:Brand
    ratingsAverage:Number
    id:string
}


export interface Subcategory{
    _id:string
    name:string
    slug:string
    Category:string
}

export interface Category {
    _id:string
    name:string
    slug:string
    image:string
}

export interface Brand {
    _id:string
    name:string
    slug:string
    image:string
}