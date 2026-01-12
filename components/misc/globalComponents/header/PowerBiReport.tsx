import React from "react"

interface PowerBiDetailModalProps {
  data: {
    title: string
    description?: string
    dashboardUrl?: string
  }
  onClose: () => void
}

const PowerBiDetailModal: React.FC<PowerBiDetailModalProps> = ({ data, onClose }) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-70">
      <div className="h-[96vh] w-full rounded-lg bg-white p-6">
        <div className="flex justify-between">
          <h2 className="text-2xl font-bold"></h2>
          {/* <button onClick={onClose} className="h-8 w-8 rounded-full bg-red-500 text-white">
            &times;
          </button> */}
           <button
            onClick={onClose}
            className="flex h-8 w-8 items-center justify-center rounded-md text-[30px] text-gray-500 hover:bg-gray-300"
          >
            &times;
          </button>
        </div>
        <div className="flex h-[96vh] w-full items-center justify-center">
          <iframe
            src={data.dashboardUrl}
            className="h-full w-full border-0 overflow-hidden"
            allowFullScreen
            title="Power BI Dashboard Preview"
          />
        </div>
      </div>
    </div>
  )
}

export default PowerBiDetailModal
