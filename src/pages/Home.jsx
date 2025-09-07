import React, {useContext, useState} from 'react'

import Nav from '../components/Nav'
import Categories from '../Cotegory'
import Card from '../components/Card'
import { food_items } from '../food'
import { dataContext } from '../context/UserContext'
import { RxCross1 } from "react-icons/rx";
import Card2 from '../components/Card2'
import { useSelector } from 'react-redux'

function Home() {
let {cate,setCate,input,showCard,setShowCard}=useContext(dataContext)

function filter(category){
  if(category==="All"){
    setCate(food_items)
  }else{
   let newList=food_items.filter((item)=>(item.food_category===category))
   setCate(newList)
  }
}
let items=useSelector(state=>state.card)



  return (
    <div className='bg-slate-300 w-full min-h-screen'>
      <Nav/>
     {!input?<div className='flex flex-wrap justify-center items-center 
       gap-6 w-[100%]'>
        {Categories.map((item)=>{
          return <div className='w-[140px] h-[150px] bg-white
          flex flex-col items-start gap-5 p-5 justify-start text-[20px] font-bold text-gray-600 
          rounded-lg shadow-xl hover:bg-green-200 cursor-pointer 
          transition-all duration-200' onClick={()=>filter(item.name)}>
            {item.icon} 
          {item.name}
         
          </div>
})}
      
      </div>:null}
      <div className='w-full flex flex-wrap gap-5 px-5 justify-center items-center pt-8 
      pb-8'>
      {cate.map((item)=>(
        <Card name={item.food_name} image={item.food_image}
        price={item.price} id={item.id} type={item.food_type}/>
      ))}  
      </div>
      
<div className={`w-full md:w-[40vw] h-[100%] fixed top-0 right-0 bg-white
shadow-xl p-6 transition-all duration-500 ${showCard?"translate-x-0":"translate-x-full"} `} >

<header className='w-[100%] flex justify-between items-center'>
<span className='text-sky-400 text-[18px] font-semibold'>Oder item</span>
<RxCross1 className='w-[30px] h-[20px] text-sky-400 text-[18px] font-semibold
cursor-ponter hover:text-gray-600'onClick={()=>setShowCard(false)}/>
</header>

</div>
{items.map((item)=>(
<card2 name={item.name} price={item.price} imge={item.image}
id={item.id} qty={item.qty}/>
))}
</div>
  )
}

export default Home
