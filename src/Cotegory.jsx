import { TiThSmallOutline } from "react-icons/ti";
import { MdFreeBreakfast } from "react-icons/md";
import { LuSoup } from "react-icons/lu";
import { CiBowlNoodles } from "react-icons/ci";
import { FaDiscourse } from "react-icons/fa";
import { LuPizza } from "react-icons/lu";
import { GiHamburger } from "react-icons/gi";


 const Categories=[
    {
        id:1,
        name:"ALL",
        icon:<TiThSmallOutline className="w-[60px] h-[60px] text-green-600"/>
                              },
      {
        id:2,
        name:"Breakfast",
        icon:<MdFreeBreakfast className="w-[60px] h-[60px] text-green-600"/>
    },
      {
        id:3,
        name:"soups",
        icon:<LuSoup  className="w-[60px] h-[60px] text-green-600"/>
    },
      {
        id:4,
        name:"pasta",
        icon:<CiBowlNoodles  className="w-[60px] h-[60px] text-green-600"/>
    },
      {
        id:5,
        name:"main_course",
        icon:<FaDiscourse  className="w-[60px] h-[60px] text-green-600"/>
    },
      {
        id:6,
        name:"pizza",
        icon:<LuPizza  className="w-[60px] h-[60px] text-green-600"/>
    },
      {
        id:7,
        name:"burger",
        icon:<GiHamburger  className="w-[60px] h-[60px] text-green-600"/>
    }
]

export default Categories