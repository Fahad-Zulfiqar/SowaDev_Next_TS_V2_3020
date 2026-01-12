import Image, { StaticImageData } from "next/image"
import tShirt from "../../../../../../public/media/dashboard/t-shirt.png"
import gloves from "../../../../../../public/media/dashboard/gloves.png"
import gaming from "../../../../../../public/media/dashboard/gaming-tool.png"
import shoes from "../../../../../../public/media/dashboard/shoes.png"
import watch from "../../../../../../public/media/dashboard/watch.png"

interface CategoryItem {
  label: string
  img: StaticImageData // Type for Next.js static image imports
}

interface CategoryProps {
  currButton: string
  setCurrButton: (label: string) => void
}

const CatagoryData: CategoryItem[] = [
  {
    label: "T-Shirt",
    img: tShirt,
  },
  {
    label: "Gaming",
    img: gaming,
  },
  {
    label: "Watch",
    img: watch,
  },
  {
    label: "Gloves",
    img: gloves,
  },
  {
    label: "Shoes",
    img: shoes,
  },
]

const Catagory = (props: CategoryProps) => {
  return (
    <div className="my-4 flex items-center gap-7 md:ml-2 md:gap-3 xl:gap-8 lgdesktop:gap-11">
      {CatagoryData?.map((item, index) => (
        <div
          className={`flex cursor-pointer flex-col items-center justify-center ${
            props.currButton === item.label ? "border-b-[3px] border-b-blue-600" : ""
          } gap-1 rounded-md border-b-[3px] border-white px-2 py-1`}
          key={index}
          onClick={() => props.setCurrButton(item.label)}
        >
          <div className="h-[30px] w-[30px] md:h-[25px] md:w-[25px] xl:h-[40px] xl:w-[40px] lgdesktop:h-[70px] lgdesktop:w-[70px]">
            <Image src={item?.img} className="h-full w-full object-cover" alt="t-shirt" />
          </div>
          <p
            className={` ${
              props.currButton === item.label ? "text-black" : "text-gray-400"
            } text-xs font-medium xl:text-sm lgdesktop:text-lg`}
          >
            {item?.label}
          </p>
        </div>
      ))}
    </div>
  )
}

export default Catagory
