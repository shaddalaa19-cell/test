"use client"
import { signOut } from 'next-auth/react'
import React from 'react'
import { DropdownMenuItem } from '../ui/dropdown-menu'
      
      export default function LogOut() {
        return <>
             <DropdownMenuItem onClick={()=> signOut({
        callbackUrl:'/'
      })} className='cursor-pointer'>Logout</DropdownMenuItem>
        </>
      }
      