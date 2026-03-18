import React from 'react'
import { GiChickenOven } from "react-icons/gi";
import { LuLeafyGreen } from "react-icons/lu";
import { useDispatch } from 'react-redux';
import { AddItem } from './CreateSlice';
import { toast } from "react-toastify"
function Cart({ items }) {
    const dispatch = useDispatch();
    return (
        <div className='h-70 w-58 shadow-lg  rounded-2xl  bg-white border-2  border-gray-300  hover:border-green-600 cursor-pointer transform transition-all duration-200 hover:scale-95'>
            <img className='h-39 w-55 flex pt-2 pl-2 rounded-2xl' src={items.foodImage} />
            <p className='mt-2 ml-3 text-[17px] font-bold'>{items.foodName}</p>
            <div className='flex justify-between mt-1'>
                <p className='ml-3 text-green-400 text-[17px] font-bold '>Rs {items.foodPrice}/-</p>
                <div className='flex text-green-400 text-[15px] font-bold mr-3'>{items.foodType === "Veg" ? <LuLeafyGreen className='h-5 w-5 mr-2' /> : <GiChickenOven className='h-5 w-5 mr-2' />} <spam>{items.foodType}</spam></div>
            </div>
            <button className='h-8 w-51 ml-3 mt-3 bg-green-500 cursor-pointer rounded-[5px] hover:bg-green-300' onClick={() => { dispatch(AddItem({ id: items.id, name: items.foodName, price: items.foodPrice, image: items.foodImage, qty: items.qty })); toast.success("item added successfully")}}>Add to Dish</button>
        </div>
    )
}

export default Cart;
