import React from 'react'
import { Link } from 'react-router-dom'
import { IoMdCart } from "react-icons/io";
import { useSelector } from 'react-redux';
import { useState } from 'react';
import { IoMdClose, IoMdMenu } from "react-icons/io";

function Header ()  {

  const [open, setOpen] = useState(false)

  const CartValue = useSelector((state) => state.productCart.cartItems)
  return (
    <div className='bg-white shadow fixed top-0 opacity-60 backdrop-blur-md h-11 left-0 right-0 z-10 text-gray-700 flex justify-between px-10 pt-2'>
        <h1 className='text-2xl'>BianconerriShop</h1>

        <ul className='hidden sm:flex gap-10'>
            <li className='hover:text-pink-600'><Link to={'/'}>Home</Link></li>
            <li className='hover:text-pink-600'><Link to={'/products'}>Products</Link></li>
            <li className='hover:text-pink-600 text-3xl'><Link to={'/cart'}><IoMdCart  className='relative'/><span className='absolute -top-2 text-pink-600 right-6'>{CartValue.length}</span></Link></li>

        </ul>

        <button className='sm:hidden' onClick={() =>setOpen(!open) }>{open ?<IoMdClose className='text-2xl' /> : <IoMdMenu className='text-2xl' />}</button>


        {open && 
          <ul className='flex flex-col absolute ml-50 h-auto w-[90px] pl-4 text-black top-5 sm:hidden'>
            <li className='hover:text-pink-600' onClick={ () => setOpen(false)}><Link to={'/'}>Home</Link></li>
            <li className='hover:text-pink-600' onClick={ () => setOpen(false)}><Link to={'/products'}>Products</Link></li>
            <li className='hover:text-pink-600 text-3xl' onClick={ () => setOpen(false)}><Link to={'/cart'}><IoMdCart  className='relative'/><span className='absolute top-9 text-pink-600 right-12 sm:hidden'>{CartValue.length}</span></Link></li>

        </ul>}

    </div>




  )
}

export default Header