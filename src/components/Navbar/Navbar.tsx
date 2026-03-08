// "use client"
import Link from 'next/link'
import React from 'react'
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu"
import { ShoppingCartIcon, UserIcon } from 'lucide-react'
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import products from '@/app/products/page'
import { signOut, useSession } from 'next-auth/react'
import LogOut from '../LogOut/LogOut'
import { getServerSession } from 'next-auth'
import { get } from 'http'
import { authOptions } from '@/types/auth'

export default async function Navbar(){

  return <>
    <nav className='bg-white shadow py-4'>
      <div className='container flex flex-col md:flex-row items-start md:items-center justify-between mx-auto font-semibold ps-4 md:ps-0'>
      <h2 className='text-2xl'>
        <Link href={'/'}>shop mart</Link>
      </h2>
      <div className="">
          <NavigationMenu>
          <NavigationMenuList>
            <NavigationMenuItem>
              <NavigationMenuLink asChild className=''>
                <Link href="/products">products</Link>
              </NavigationMenuLink>
            </NavigationMenuItem>
              

             <NavigationMenuItem>
              <NavigationMenuLink asChild className=''>
                <Link href="/brands">brands</Link>
              </NavigationMenuLink>
            </NavigationMenuItem>


             <NavigationMenuItem>
              <NavigationMenuLink asChild className=''>
                <Link href="/categories">categories</Link>
              </NavigationMenuLink>
            </NavigationMenuItem>

          </NavigationMenuList>
        </NavigationMenu>
      </div>
        <div className="">
          <NavigationMenu>
          <NavigationMenuList>


            <DropdownMenu>
  <DropdownMenuTrigger asChild>
    <UserIcon className='size-6'/>
  </DropdownMenuTrigger>
  <DropdownMenuContent>
    <DropdownMenuGroup>
      <DropdownMenuLabel>My Account</DropdownMenuLabel>
      <Link href={'/profile'}>
            <DropdownMenuItem>Profile</DropdownMenuItem>
      </Link>
       <Link href={'/my-orders'}>
            <DropdownMenuItem>Myorders</DropdownMenuItem>
      </Link>
       <Link href={'/login'}>
            <DropdownMenuItem>Login</DropdownMenuItem>
      </Link>
       <Link href={'/register'}>
            <DropdownMenuItem>register</DropdownMenuItem>
      </Link>
      <LogOut/>
    </DropdownMenuGroup>
  </DropdownMenuContent>
</DropdownMenu>
            <NavigationMenuItem>
              <NavigationMenuLink asChild className=''>
                <Link href="/cart"><ShoppingCartIcon className='size-6 text-inherit'/></Link>
              </NavigationMenuLink>
            </NavigationMenuItem>
          </NavigationMenuList>
        </NavigationMenu>
      </div>
      </div>
    </nav>
  </>
}