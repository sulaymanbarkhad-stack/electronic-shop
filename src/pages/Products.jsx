import { useNavigate } from 'react-router-dom'
import { useState } from 'react'
import { useDispatch } from 'react-redux'
import { addToCart } from '../Redux/Reducer/Cart'

function Products ({xog})  {

const [search, setsearch] = useState("")
const navigate = useNavigate()

const Dispatch = useDispatch()

const productsfiltered = xog.filter((item) => 
item.name.toLowerCase().includes(search.toLowerCase()))

  return (
   
  <>
   <input className='w-[400px] h-[50px] mt-20 ml-11 rounded-[10px] text-xl pl-5 text-black border outline-0' type="text" placeholder='search products' value={search} onChange={(e) => setsearch(e.target.value)} />
  <div className='flex flex-wrap gap-3 mt-20 '>
    {productsfiltered.map((data) => {
        return (
            <div className='w-[380px] h-[450px] shadow rounded-2xl pl-7  ml-6 mt-10'>
                <img className='w-[300px] h-[300px] object-cover   rounded-[20px]' src={data.image} alt="" />
               <div className='flex gap-10'> 
                <h1 className='text-xl font-bold'>{data.name}</h1>
                <p className='text-xl'>${data.price}</p>
                </div>
              <div className=' flex gap-5'>
                <button onClick={() => Dispatch(addToCart(data))} className='w-[150px] h-[50px] bg-blue-400 text-white  rounded-2xl mt-5 '>Add to Cart</button>
                  <button onClick={() => navigate (`ProductDetail`)}  className='w-[120px] h-[50px] bg-yellow-400 text-white rounded-2xl mt-5 '>View</button>
              </div>
            </div>
        )
    })}
  </div>
  </>
  )
}

export default Products