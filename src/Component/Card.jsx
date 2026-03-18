import React from 'react'
import { RiDeleteBin6Line } from "react-icons/ri";
import { RemoveItem,Increment,Decrement } from './CreateSlice';
import { useDispatch, useSelector } from 'react-redux';
import { toast } from 'react-toastify';

function Card({ item }) {
    
    const dispatch = useDispatch();
  return (
    <div className='flex justify-between h-28 w-102 border border-gray-200 shadow container mx-auto rounded-[7px] p-2 '>
          <div className='flex'>
          <img className='h-23 w-30 rounded-[8px] ' src={item.image} />
          <div className='ml-3 mt-2'>
              <p className='text-[17px] font-bold'>{item.name}</p>
              <div className='flex mt-3 items-center h-8 w-21 border text-green-400 border-green-400 text-[19px] font-semibold rounded-[8px]'>
                      <button className='h-8 w-7  text-center cursor-pointer hover:bg-gray-200 rounded-l-[8px] border border-green-400' onClick={() =>item.qty>1? dispatch(Decrement(item.id)):1}>-</button>
                      <div className='h-8 w-7 bg-gray-200 text-center border border-green-400'>{item.qty}</div>
                      <button className='h-8 w-7 text-center cursor-pointer hover:bg-gray-200 rounded-r-[8px] border border-green-400' onClick={() => dispatch(Increment(item.id))}>+</button>
                  </div>
              </div>
          </div>
          <div className='mt-3'>
              <p className='text-[17px] font-semibold text-green-500'>Rs {item.price }/-</p>
              <button><RiDeleteBin6Line onClick={() => { dispatch(RemoveItem(item.id)); toast("remove item successfully") }} className='text-[17px] font-semibold text-red-500 mt-4 ml-7 cursor-pointer' /></button>  
          </div>
    </div>
  )
}

export default Card
