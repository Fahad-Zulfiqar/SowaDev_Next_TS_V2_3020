import React from "react"
import Tooltip from "../../../../../../components/misc/pureComponents/tooltip/Tooltip"

interface PurchaseVendorDetailProps {
  data: string
}

const PurchaseVendorDetail: React.FC<PurchaseVendorDetailProps> = ({ data }) => {
  return (
    <div>
      <div className="line-clamp-1 flex h-full w-full items-center justify-center px-2 text-[14px] text-customblack">
        <Tooltip content={data}>
          <div className="h-full">
            <p className="line-clamp-1">{data}</p>
          </div>
        </Tooltip>
      </div>
    </div>
  )
}

export default PurchaseVendorDetail
