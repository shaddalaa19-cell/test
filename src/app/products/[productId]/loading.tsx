import React from 'react'
export default function loading(){
  return (
        <div className="min-h-{80vh} flex items-center justify-center bg-white">
            <div className="text-center">
                {/* techmart logo */}
                <div className="flex items-center justify-center mb-8">
                 <div className="w-12 h-12 bg-black flex items-center justify-center mr-3">
                    <span className="text-white font-bold text-2x1">S</span>
                </div>
                    <span className="text-3x1 font-bold text-black">ShopMart</span>
                </div>
            {/* Spinner */}
            <div className="relative">
                <div className="w-16 h-16 border-4 border-gray-200 border-t-black rounded-full animate-spin"></div>
                <div className="w-12 h-12 border-4 border-gray-100 border-b-gray-400 rounded-full animate-spin
                left-1/2 transform -translate-x-1/2"></div> 
            </div>     
        </div>
    </div>    
  )
  }

  


