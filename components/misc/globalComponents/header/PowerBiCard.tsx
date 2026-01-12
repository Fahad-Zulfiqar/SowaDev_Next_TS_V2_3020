import React from "react"

interface CardProps {
  title?: string
  bgColor?: string
  textColor?: string
  fontSize?: string
  dashboardUrl?: string
  onClick?: () => void
}

const PowerBiCard: React.FC<CardProps> = ({
  title = "",
  bgColor = "#040642",
  textColor = "white",
  fontSize = "34px",
  onClick
}) => {
  return (
    <div className={`flex cursor-pointer items-center justify-center rounded-lg shadow-lg shadow-gray-500`}
    onClick={onClick}>
      <div className="h-[160px] w-[25vw] overflow-hidden rounded-lg text-center">
        <h2
          className={`flex h-full w-full items-center justify-center font-extrabold`}
          style={{
            backgroundColor: bgColor,
            color: textColor,
            fontSize,
            textDecoration: "underline",
            textDecorationThickness: "4px",
            textUnderlineOffset: "8px",
          }}
        >
          {title}
        </h2>
      </div>
    </div>
  )
}

export default PowerBiCard
