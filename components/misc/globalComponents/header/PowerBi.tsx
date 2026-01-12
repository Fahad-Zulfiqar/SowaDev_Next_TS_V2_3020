"use client"
import React, { useState } from "react"
import PowerBiSubCard from "./PowerBiCard"
import PowerBiDetailReport from "./PowerBiReport"
interface ListItem {
  title: string
  bgColor: string
  dashboardUrl: string
}
const listData: ListItem[] = [
  {
    title: "MANAGEMENT",
    bgColor: "#040642",
    dashboardUrl:
      "https://app.powerbi.com/view?r=eyJrIjoiZWU3ZjQ5YzQtOTJiMi00MWVjLThiYTktZmQ3MDVjMjJjNzVkIiwidCI6ImRhYWRlZmU1LTdlNTUtNDlhOC04NjVhLTI5Y2Y3NTE5MTBmNiJ9",
  },
  {
    title: "SALES",
    bgColor: "#097716",
    dashboardUrl:
      "https://app.powerbi.com/view?r=eyJrIjoiNDY1NDk3NWMtMDMzNi00MjgxLTlkNDgtZDQxYTdhMjNmZDY0IiwidCI6ImRhYWRlZmU1LTdlNTUtNDlhOC04NjVhLTI5Y2Y3NTE5MTBmNiJ9",
  },
  {
    title: "MARKETING",
    bgColor: "#930108",
    dashboardUrl:
      "https://app.powerbi.com/view?r=eyJrIjoiNTc5NzA0MjMtNTg3Ni00ODk4LWE0OWEtNzU2YzFhYzc0NDVhIiwidCI6ImRhYWRlZmU1LTdlNTUtNDlhOC04NjVhLTI5Y2Y3NTE5MTBmNiJ9",
  },
  {
    title: "CUSTOMER",
    bgColor: "#005ce2",
    dashboardUrl:
      "https://app.powerbi.com/view?r=eyJrIjoiNjY0MTI4ZWUtZTFkYy00ZWQ5LTgyNjUtZmU5ZDgxMTg0OWZkIiwidCI6ImRhYWRlZmU1LTdlNTUtNDlhOC04NjVhLTI5Y2Y3NTE5MTBmNiJ9",
  },
]

const PowerBi: React.FC = ({ isOpen, onClose }: any) => {
  const [selectedCard, setSelectedCard] = useState<ListItem | null>(null)
  if (!isOpen) return null

  const handleCardClick = (cardData: ListItem) => {
    setSelectedCard(cardData)
  }

  const handleDetailClose = () => {
    setSelectedCard(null)
  }

  return (
    <div className="fixed inset-0 z-50 mx-auto flex h-full w-full items-center justify-center bg-black bg-opacity-50">
      <div className="h-[96vh] w-[96vw] rounded-lg bg-white p-6">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-xl font-bold underline underline-offset-4"></h2>
          <button
            onClick={onClose}
            className="flex h-8 w-8 items-center justify-center rounded-md text-[30px] text-gray-500 hover:bg-gray-300"
          >
            &times;
          </button>
        </div>
        <div>
          {/* Your modal content here */}
          {/* <p>This is your PowerBI modal content.</p> */}
          <div className="h-32"></div>
          <div className="mx-auto flex w-[60vw] flex-row flex-wrap items-center justify-center gap-6">
            {/* <PowerBiSubCard title="MANAGEMENT" bgColor="#040642" />
            <PowerBiSubCard title="SALES" bgColor="#097716" />
            <PowerBiSubCard title="MARKETING" bgColor="#930108" />
            <PowerBiSubCard title="CUSTOMER" bgColor="#005ce2" /> */}
            {listData.map((e: ListItem) => {
              return (
                <PowerBiSubCard key={e.title} title={e.title} bgColor={e.bgColor} onClick={() => handleCardClick(e)} />
              )
            })}
          </div>
        </div>
        {selectedCard && <PowerBiDetailReport data={selectedCard} onClose={handleDetailClose} />}
      </div>
    </div>
  )
}

export default PowerBi
