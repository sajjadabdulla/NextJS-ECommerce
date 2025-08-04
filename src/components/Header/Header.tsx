'use client'
import Image from "next/image"
import Img from "../../../public/EC Logo.png"
import { useState } from 'react'
import {
  Dialog,
  DialogPanel,
  PopoverGroup,
} from '@headlessui/react'
import {
  Bars3Icon,
  XMarkIcon,
} from '@heroicons/react/24/outline'
import Link from "next/link"
import CartIconWithCount from "../CartIcon/CartIcon"



export default function Example() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <header className="bg-red-950">
      <nav aria-label="Global" className="mx-auto h-20 flex max-w-7xl items-center justify-between  lg:px-8">
        <div className="flex lg:flex-1">
          <Link href="/" className="-m-1.5 p-1.5  ">
            <span className="sr-only">Your Company</span>
            <Image
              alt="logo"
              src={Img}
              className="h-12 w-auto"
            />
          </Link>
        </div>
        <div className="flex lg:hidden">
          <button
            type="button"
            onClick={() => setMobileMenuOpen(true)}
            className="-m-2.5 inline-flex items-center justify-center rounded-md p-2.5 "
          >
            <span className="sr-only">Open main menu</span>
            <Bars3Icon aria-hidden="true" className="size-9 mr-5" />
            <div className="absolute -top- -right-"><CartIconWithCount/></div>
          </button>
        </div>
        <PopoverGroup className="hidden lg:flex lg:gap-x-12">

          <Link href="/" className="text-sm/6 font-semibold ">
            Home
          </Link>
          <Link href="/products" className="text-sm/6 font-semibold ">
            Products
          </Link>
          <Link href="/about" className="text-sm/6 font-semibold ">
            About
          </Link>
          <Link href="/contact-us" className="text-sm/6 font-semibold ">
            Contact
          </Link>
           <Link href="/login" className="text-sm/6 font-semibold ">
            Log in <span aria-hidden="true">&rarr;</span>
          </Link>
          
          
        </PopoverGroup>
        <div className="hidden lg:flex lg:flex-1 lg:justify-end gap-5">
         
          <CartIconWithCount/>
         
        </div>
      </nav>
      <Dialog open={mobileMenuOpen} onClose={setMobileMenuOpen} className="lg:hidden">
        <div className="fixed inset-0 z-50" />
        <DialogPanel className="fixed inset-y-0 right-0 z-50 w-full overflow-y-auto bg-red-950 p-6 sm:max-w-sm sm:ring-1 sm:ring-gray-900/10">
          <div className="flex items-center  justify-between">
            <Link href="/" className="-m-1.5 p-1.5 ">
              <span className="sr-only">Your Company</span>
              <Image
                alt="logo"
                src={Img}
                className="h-11 w-auto"
              />
            </Link>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              className="-m-2.5 rounded-md p-2.5 "
              
            >
              <span className="sr-only ">Close menu</span>
              <XMarkIcon aria-hidden="true" className="size-6 hover:bg-gray-900" />
            </button>
          </div>
          <div className="mt-6 flow-root">
            <div className="-my-6 divide-y ">
              <div className="space-y-2 py-6">
                
                <Link
                  href="/"
                  className="-mx-3 block rounded-lg px-3 py-2 text-base/7 font-semibold  hover:bg-gray-900"
                >
                  Home
                </Link>
                <Link
                  href="/products"
                  className="-mx-3 block rounded-lg px-3 py-2 text-base/7 font-semibold  hover:bg-gray-900"
                >
                  Products
                </Link>
                <Link
                  href="/about"
                  className="-mx-3 block rounded-lg px-3 py-2 text-base/7 font-semibold  hover:bg-gray-900"
                >
                  About
                </Link>
                <Link
                  href="/contact-us"
                  className="-mx-3 block rounded-lg px-3 py-2 text-base/7 font-semibold  hover:bg-gray-900"
                >
                  Contact
                </Link>
                <Link
                  href="/cart"
                  className="-mx-3 block rounded-lg px-3 py-2 text-base/7 font-semibold  hover:bg-gray-900"
                >
                  Cart
                  
                </Link>
              </div>
              <div className="py-6">
                <Link
                  href="/login"
                  className="-mx-3 block rounded-lg px-3 py-2.5 text-base/7 font-semibold  hover:bg-gray-900"
                >
                  Log in
                </Link>
              </div>
            </div>
          </div>
        </DialogPanel>
      </Dialog>
    </header>
  )
}
