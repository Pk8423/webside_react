import { Additem } from '../redux/cardSlice';
import {useDispatch} from 'react-redux';
import React from 'react'
import image1 from "../assets/image1.avif"
import { LuLeafyGreen } from "react-icons/lu";
import { GiChickenOven } from "react-icons/gi";

function Card({name,image,id,price,type}) {
  let dispatch=useDispatch()
  return (
    <div className='w-[300px] h-[400px] bg-white p-3 rounded-lg
    flex flex-col gap-3 shadow-lg hover:border-2 border-amber-500 '>
      <div className='w-[100%] h-[60%] overflow-hidden 
      rounded-lg'>
<img src={image} alt="" className='object-cover'/>
      </div>
      <div className='text-2xl font-semibold'>
{name}
      </div>
      <div className='w-full flex justify-center items-center'>
<div className='text-lg font-bold text-green-500 pr-26'>Rs {price}/-</div>
<div className='flex justify-center items-center gap-2
text-green-500 text-lg font-semibold'>{type==="Vag"?<LuLeafyGreen />:<GiChickenOven />}<span>{type}</span></div>

      </div>
      <button className='w-full p-3 rounded-lg bg-green-500 text-white hover:bg-green-400 transition-all' onClick={()=>dispatch(Additem({id:id, name:name,price:price,image:image,
        qty:1
      }))}>Add to dish</button>
    </div>
  )
}

export default Card
