import { Mail, MapPin, Phone } from 'lucide-react'
import React from 'react'

const Footer = () => {
  return<>
    <footer className="bg-white border-t border-gray-200 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
           {/* shopmart information column  */}
          <div className="lg:col-span-1">
            <div className="flex items-center mb-4">
              <div className="w-8 h-8 bg-black flex items-center justify-center mr-3">
                <span className='text-white font-bold text-lg'>T</span>
              </div>
              <span className='text-xl font-bold text-black'>ShopMart</span>
            </div>
            <p className='text-gray-600 text-sm mb-6 leading-relaxed'>
              your one-stop destination for the latest technology, fashion, and lifestyle products.
              Quality guaranteed with fast shipping and excellent custimer service
            </p>
            
             <div className="space-y-3">
              <div className="flex items-center text-gray-600 text-sm">
               <MapPin className='w-4 h-4 mr-2' />
                 <span>123 shop street, octoper city, Dc 12345</span>
               </div>
              <div className="flex items-center text-gray-600 text-sm">
                 <Phone className="w-4 h-4 mr-2" />
                 <span>(+20)010933333</span>
               </div>
               <div className="flex items-center text-gray-600 text-sm">
                 <Mail className='w-4 h-4 mr-2'/>
               <span>support@shopmart.com</span>
              </div>
             </div>
           </div> 

          {/* shop colum */}



          <div>
            <h3 className='text-black font-bold text-md mb-4'>shop</h3>
            <ul className='space-y-2'>
              <li><a href='/categories' className='text-gray-600 text-sm hover:text-black transition-colors'>Electronics</a></li>
              <li><a href='/categories' className='text-gray-600 text-sm hover:text-black transition-colors'>fashion</a></li>
              <li><a href='/categories' className='text-gray-600 text-sm hover:text-black transition-colors'>Home & garden</a></li>
              <li><a href='/categories' className='text-gray-600 text-sm hover:text-black transition-colors'>Sports</a></li>
              <li><a href='/categories' className='text-gray-600 text-sm hover:text-black transition-colors'>Deals</a></li>
            </ul>
          </div>




          {/* customer service colum */}
          <div>
            <h3 className='text-black font-bold text-md mb-4'>Customer service</h3>
            <ul className='space-y-2'>
              <li><a href='/contact'className='text-gray-600 text-sm hover:text-black transition-colors'>contact us</a></li>
              <li><a href='/help'className='text-gray-600 text-sm hover:text-black transition-colors'>Help center</a></li>
              <li><a href='/track-order'className='text-gray-600 text-sm hover:text-black transition-colors'>Track your order</a></li>
              <li><a href='/returns'className='text-gray-600 text-sm hover:text-black transition-colors'>returns</a></li>
              <li><a href='/size-guide'className='text-gray-600 text-sm hover:text-black transition-colors'>size guide</a></li>
            </ul>
          </div>

          {/* About column */}
            <div>
            <h3 className='text-black font-bold text-md mb-4'>about</h3>
            <ul className='space-y-2'>
              <li><a href='/about'className='text-gray-600 text-sm hover:text-black transition-colors'>about</a></li>
              <li><a href='/careers'className='text-gray-600 text-sm hover:text-black transition-colors'>careers</a></li>
              <li><a href='/press'className='text-gray-600 text-sm hover:text-black transition-colors'>press</a></li>
              <li><a href='/investor-relations'className='text-gray-600 text-sm hover:text-black transition-colors'>investor-relations</a></li>
              <li><a href='/sustainability'className='text-gray-600 text-sm hover:text-black transition-colors'>sustainability</a></li>
            </ul>
          </div>

                

          {/* policies column */}
          <div>
            <h3 className='text-black font-bold text-md mb-4'> policies</h3>
             <ul className='space-y-2'>
              <li><a href='/privacy-policy'className='text-gray-600 text-sm hover:text-black transition-colors'>privacy policy</a></li>
              <li><a href='/terms-of-service'className='text-gray-600 text-sm hover:text-black transition-colors'>terms of service</a></li>
              <li><a href='/cookie-policy'className='text-gray-600 text-sm hover:text-black transition-colors'>cookie policy</a></li>
              <li><a href='/shipping-policy'className='text-gray-600 text-sm hover:text-black transition-colors'>shipping policy</a></li>
              <li><a href='/refund-policy'className='text-gray-600 text-sm hover:text-black transition-colors'>refund policy</a></li>
            </ul>
          </div>
          </div>
          </div>
          </footer>
  </>;
}
export default  Footer;