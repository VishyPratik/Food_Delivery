import React, { useState } from 'react'
import { createContext } from 'react'
import foodData from './FoodData';
import { FaBullseye } from 'react-icons/fa';
export const dataContext = createContext();
export default function UserContext({ children }) {
    const [cate, setCate] = useState(foodData);
    const [input, setInput] = useState("");
    const [showCard, setShowCard]=useState(false)
    const allData = { cate, setCate, input, setInput,showCard,setShowCard };
  return (
      <div>
          <dataContext.Provider value={allData}>
              {children}
              
          </dataContext.Provider>
     
    </div>
  )
}
