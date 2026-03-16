import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { removeFromCart } from '../Redux/Reducer/Cart'

function Cart ()  {

    const CartValue = useSelector((state) => state.productCart.cartItems)

    const Dispatch = useDispatch()

    const handleRemove = (index) => {
        Dispatch(removeFromCart(index));
    };

    const Total = CartValue.reduce((sum, item) => sum + item.price, 0)
  return (
    <>
    <div cl></div>

    {CartValue.map((item, index) => {
        return (
            <div className='border border-1 flex gap-10 w-[700px] h-[300px] mt-30 ml-19 rounded-[20px]'>
                <img className='object-cover w-[200px] h-[200px] mt-10 ml-10' src={item.image} alt="" />

                <div className='flex gap-5 mt-25'>
                    <h1 className='font-bold'>{item.name}</h1>
                    <p className='text-xl'>Price: ${item.price}</p>
                    <button onClick={() => handleRemove(index)} className='rounded-lg w-[80px] h-[40px] cursor-pointer hover:bg-slate-300 duration-500 bg-blue-400 text-white '>Remove</button>
                </div>
            </div>
            

           
        )
    })}

     <div className='w-[700px] mt-25 ml-19'>
                <hr />

    
            </div>

            <p className='mt-5 ml-20 font-bold text-xl'>Total: ${Total.toFixed(2)}</p>
    </>
  )
}

export default Cart