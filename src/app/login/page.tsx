import LoginForm from '@/components/LoginForm/LoginForm'
import { LogIn } from 'lucide-react'
import React from 'react'

export default function login() {
  return <div className="flex flex-col gap-3 justify-center items-center h-[60vh]">
     <h1>login</h1>
     <LoginForm/>
  </div>
}
