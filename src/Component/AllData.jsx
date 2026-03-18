import { TiThSmallOutline } from "react-icons/ti";
import { MdOutlineFreeBreakfast } from "react-icons/md";
import { CiBowlNoodles } from "react-icons/ci";
import { GiFullPizza } from "react-icons/gi";
import { GiHamburger } from "react-icons/gi";
import { TbSoup } from "react-icons/tb";
import { GiNoodles } from "react-icons/gi";

const products = [
    {
        "id": 1,
        "name": "All",
        "icon": <TiThSmallOutline className="h-15 w-15 text-green-400" />
    },
    {
        "id": 2,
        "name": "Breakfast",
        "icon": <MdOutlineFreeBreakfast className="h-15 w-15 text-green-400" />
    },
    {
        "id": 3,
        "name": "Soup",
        "icon": <TbSoup className="h-15 w-15 text-green-400" />
    },
    {
        "id": 4,
        "name": "Pasta",
        "icon": <CiBowlNoodles className="h-15 w-15 text-green-400" />
    },
    {
        "id": 5,
        "name": "Noodles",
        "icon": <GiNoodles className="h-15 w-15 text-green-400" />
    },
    {
        "id": 6,
        "name": "Pizza",
        "icon": <GiFullPizza className="h-15 w-15 text-green-400" />
    },
    {
        "id": 7,
        "name": "Burger",
        "icon": <GiHamburger className="h-15 w-15 text-green-400" />
    }
]

export default products;