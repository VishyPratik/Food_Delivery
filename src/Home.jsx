import { useContext } from 'react'
import { RxCross2 } from "react-icons/rx";
import Navbar from './Component/Navbar'
import products from './Component/AllData'
import Cart from './Component/Cart'
import foodData from './Component/FoodData'
import { dataContext } from './Component/UserContext'
import Card from './Component/Card';
import { useSelector } from 'react-redux';
import { toast } from 'react-toastify';
export default function Home() {
    const { cate, setCate, input, setInput, showCard, setShowCard } = useContext(dataContext);

    const filterCategory = (category) => {
        if (category === "All") {
            setCate(foodData);
        }
        else {
            const result = foodData.filter((item) => item.foodCategory === category);
            setCate(result);
        }
    };

    const item = useSelector(state => state.cart)
    const subTotal = item.reduce((total, item) => total + item.qty * item.price, 0)
    const deliveryFee = 20;
    const taxes = subTotal * 0.5 / 100;
    const totalAmount = Math.floor(subTotal + deliveryFee + taxes);
    
    return (
        
      
        <div className='h-full w-full bg-slate-300'>
            <Navbar />
            {!input ? <div className="flex justify-center gap-10 container mx-auto mt-4">
                {
                    products.map((item) => {
                        return <div onClick={() => filterCategory(item.name)} className="h-25 w-29 rounded pt-1 pl-3 bg-white cursor-pointer transform transition-all duration-300 hover:bg-green-200 shadow-4xl">

                            <p>{item.icon}</p>
                            <p className="text-[17px] font-bold text-gray-500 mt-1">{item.name} </p>

                        </div>
                    })
                }
            </div> : null}
            { cate.length > 0 ?
                < div className='w-full flex flex-wrap gap-10 p-15 justify-center'>
            {
                cate.map((item) => <Cart key={item.id} items={item} />)
            }
          
                </div> : <div className='text-center text-2xl font-bold text-green-500 mt-9'>No Dish Found</div>
                
}
          <img className='h-110 p-10 w-full' src="https://img.freepik.com/premium-vector/food-youtube-banner-channel-template_1091247-157.jpg"  />  
                <div className={`fixed overflow-auto h-full w-106 overflow-auto bg-white transition-all duration-600  right-0 top-0 ${showCard?"translate-x-0":"translate-x-full"}`}>
                    <header className='flex justify-between p-6 font-bold text-[18px] text-green-400'>
                        <spam className="mt-1">Order Items</spam>
                        <RxCross2 className='text-3xl mt-1 mr-1 cursor-pointer hover:text-black' onClick={()=>setShowCard(false)}/>  
                    </header>
                    {item.length > 0 ?
                        <>
                        
                            <div className='flex gap-3 flex-col '>
                                {
                                    item.map((items) => <Card item={items} />)
                                }
                            </div>
                            <div className='h-0.5 ml-3 mt-6 w-100 bg-gray-400'></div>
                            <div className='p-5'>
                                <div className='flex justify-between font-bold '>
                                    <p className='ml-4 text-gray-700'>Subtotal</p>
                                    <p className=' text-green-400 text-[17px] mr-2 '>Rs {subTotal}/-</p>
                                </div>
                                <div className='flex justify-between mt-1 font-bold '>
                                    <p className='ml-4  text-gray-700'>Delivery Fee</p>
                                    <p className=' text-green-400 text-[17px] mr-2 '>Rs {deliveryFee}/-</p>
                                </div>
                                <div className='flex justify-between mt-1 font-bold '>
                                    <p className='ml-4  text-gray-700'>Taxes</p>
                                    <p className=' text-green-400 text-[17px]  mr-2 '>Rs {taxes}/-</p>
                                </div>
                            </div>
                            <div className='h-0.5 ml-3 w-100 bg-gray-400'></div>
                            <div className='flex justify-between  font-bold mt-4'>
                                <p className='ml-9 font-bold text-[18px]  text-gray-800 ' >Total</p>
                                <p className=' text-green-400 text-[17px]  mr-8 '>Rs {totalAmount}/-</p>
                            </div>
                            <div className='text-center mt-5 text-[16px] font-semibold'>
                            <button className='h-8 w-85 rounded-[7px] bg-green-500 text-white cursor-pointer hover:bg-green-400' onClick={() => { toast.success("Order Placed successfully")}}>Place Order</button>
                            </div>

                        </> : <div className='text-center text-2xl text-green-500 font-bold'>Empty Item</div>
                         
                    }
                
               
            </div>
          
        </div>
            
  )
}
