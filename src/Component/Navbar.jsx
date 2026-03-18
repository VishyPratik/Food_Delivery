import { useContext, useEffect } from "react";
import { MdFastfood } from "react-icons/md";
import { FaSearch } from "react-icons/fa";
import { LuShoppingBag } from "react-icons/lu";
import { dataContext } from "./UserContext";
import foodData from "./FoodData";
import { useSelector } from "react-redux";
export default function Navbar() {
    const { input, setInput, cate, setCate, showCard, setShowCard } = useContext(dataContext)
    useEffect(() => {
        const result = foodData.filter((item) => item.foodName.includes(input) || item.foodName.toLowerCase().includes(input))
        setCate(result);
    }, [input])
    const item = useSelector(state => state.cart)
    return (
        <div className="flex justify-between pt-10 pl-9 pr-9 font-sans container mx-auto">
            <div className="h-15 w-15 rounded-2xl bg-white flex justify-center items-center">
                <MdFastfood className="h-8 w-8 text-green-400" />
            </div>
            <div className="flex pt-3 pl-5 h-12 w-200 bg-white mt-1 rounded shadow">
                <FaSearch className="h-7 w-7 pt-1 text-green-400 font-bold" />
                <form onSubmit={(e) => e.preventDefault()}>

                    <input onChange={(e) => setInput(e.target.value)} value={input} className="outline-none pl-4 w-100 text-[18px] font-bold" type="text" placeholder="Search Items ..." />
                </form>
            </div>
            <div className="h-15 w-15 relative rounded-2xl bg-white flex justify-center items-center cursor-pointer shadow " onClick={() => setShowCard(true)}>
                <LuShoppingBag className="h-8 w-8 text-green-400" />
                <div className="absolute bottom-9 left-10  text-green-400 font-bold text-[18px] ">
                    {item.length}
                </div>


            </div>
        </div>
    )
}    