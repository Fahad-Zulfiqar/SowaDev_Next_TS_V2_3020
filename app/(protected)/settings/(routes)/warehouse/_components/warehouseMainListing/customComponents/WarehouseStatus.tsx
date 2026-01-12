import React from "react"

interface WarehouseStatusProps {
  rowData: {
    ACTIVE_FLAG?: "Y" | "N" | string // Specific possible values
    // Add other properties of rowData if needed
  }
}

const WarehouseStatus: React.FC<WarehouseStatusProps> = ({ rowData }) => {
  // console.log("customer status", rowData);

  const getBackgroundColor = (status: string | undefined) => {
    switch (status) {
      case "Y":
        return "bg-[#4ade80]"
      case "N":
        return "bg-[#FF0000]"
      default:
        return ""
    }
  }

  return (
    <div className="w-full">
      <div
        className={`${getBackgroundColor(
          rowData?.ACTIVE_FLAG
        )} flex h-full w-full items-center justify-center text-center text-white`}
      >
        <p className="py-1 text-[14px] text-white">{rowData?.ACTIVE_FLAG == "Y" ? "Active" : "Inactive"}</p>
      </div>
    </div>
  )
}

export default WarehouseStatus
