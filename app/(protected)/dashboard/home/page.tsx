"use client"
import React, { useState } from "react"
// import DashbordNav from "./_components/DashbordNav";
// import TabsNav from "../../../components/misc/landingNavebar/TabsNav";
import Card from "./_components/cards/Card"
import LeftNavbarContent from "./_components/leftNavbarContent/LeftNavbarContent"
import Catagory from "./_components/catagories/Catagory"
import ProductList from "./_components/productList/ProductList"
import RightSideContent from "./_components/rightSideContent/RightSideContent"

interface ChartCardData {
  title: string
  activeQty: string
  chart: string
  amount: string
  change: string
  [key: string]: any // for any additional props
}

const chartCardData: ChartCardData[] = [
  {
    title: "Sales",
    activeQty: "20 Active",
    chart: "lineChart",
    amount: "550",
    change: "28%",
  },
  {
    title: "Purchase",
    activeQty: "15 Active",
    chart: "barChart",
    amount: "556",
    change: "12%",
  },
  {
    title: "Returns",
    activeQty: "2 Active",
    chart: "lineChart",
    amount: "550",
    change: "28%",
  },
]

function page() {
  const [currButton, setCurrButton] = useState<string>("T-Shirt")
  const token = true
  return (
    <div className="flex w-full flex-1 md:pl-[8px] md:pt-[15px] lg:px-[20px] lg:pt-[18px] xl:px-[10px] xl:pt-[25px] 2xl:pl-[15px] 2xl:pr-[20px] lgdesktop:px-[40px]">
      <div className="overflow-y-auto md:w-[19%] md:pr-[10px] lg:w-[18%] xl:w-[22%]">
        <LeftNavbarContent />
      </div>
      {/* Main Content */}
      <div className="flex w-[50%] flex-col md:w-[55%] md:gap-[20px] lg:w-[60%] xl:w-[53%] xl:gap-[40px] lgdesktop:gap-4">
        <div className="flex w-full justify-evenly px-10 md:gap-2 md:px-0 [&>*:nth-child(even)]:bg-[#bee3f2] [&>*:nth-child(odd)]:bg-[rgb(246,213,217)]">
          {chartCardData.map(({ title, activeQty, chart, amount, change, ...props }) => {
            return <Card title={title} activeQty={activeQty} 
            //@ts-ignore
            chart={chart} amount={amount} change={change} />
          })}
        </div>
        <div className="w-full">
          <Catagory currButton={currButton} setCurrButton={setCurrButton} />
          {currButton === "T-Shirt" && <ProductList />}
          {currButton === "Gaming" && "Gaming"}
          {currButton === "Shoes" && "Shoes"}
          {currButton === "Watch" && "Watch"}
          {currButton === "Gloves" && "Gloves"}
        </div>
      </div>
      <div className="w-[25%] overflow-y-auto md:w-[26%] lg:w-[22%] xl:w-[25%]">
        <RightSideContent />
      </div>
    </div>
  )
}

export default page
