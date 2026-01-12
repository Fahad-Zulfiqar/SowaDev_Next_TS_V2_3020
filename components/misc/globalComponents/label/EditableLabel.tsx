"use client"
import { KeyboardEvent, useState, useEffect } from "react"

interface EditableLabelProps {
  value: string
  onChange: (value: string) => void
  showAsterisk?: boolean
  className?: string
  inputSectionId?: string
  initiallyActive?: boolean
  hideInputWhenInactive?: boolean
  onActiveChange?: (isActive: boolean) => void
  initiallyRequired?: boolean
  onRequiredChange?: (isRequired: boolean) => void
}

const EditableLabel: React.FC<EditableLabelProps> = ({ 
  value, 
  onChange, 
  showAsterisk = false, 
  className = "",
  inputSectionId,
  initiallyActive = true,
  hideInputWhenInactive = false,
  onActiveChange,
  initiallyRequired = false,
  onRequiredChange
}) => {
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false)
  const [tempValue, setTempValue] = useState<string>(value)
  const [isActive, setIsActive] = useState<boolean>(initiallyActive)
  const [pendingActiveState, setPendingActiveState] = useState<boolean>(initiallyActive)
  const [isRequired, setIsRequired] = useState<boolean>(initiallyRequired)
  const [pendingRequiredState, setPendingRequiredState] = useState<boolean>(initiallyRequired)

  // Apply changes only after saving
  const handleSave = () => {
    if (tempValue.trim() !== "") {
      onChange(tempValue)
    }
    setIsActive(pendingActiveState)
    setIsRequired(pendingRequiredState)
    
    if (onActiveChange) {
      onActiveChange(pendingActiveState)
    }
    if (onRequiredChange) {
      onRequiredChange(pendingRequiredState)
    }
    setIsModalOpen(false)
  }

  // Update the DOM when isActive changes
  useEffect(() => {
    if (inputSectionId) {
      const inputSection = document.getElementById(inputSectionId)
      if (!inputSection) {
        console.warn(`Input section with ID ${inputSectionId} not found`)
        return
      }

      if (hideInputWhenInactive) {
        inputSection.style.display = isActive ? '' : 'none'
      } else {
        const inputs = inputSection.querySelectorAll('input, select, textarea')
        inputs.forEach(input => {
          if (input instanceof HTMLInputElement || 
              input instanceof HTMLSelectElement || 
              input instanceof HTMLTextAreaElement) {
            input.disabled = !isActive
          }
          input.classList.toggle('opacity-70', !isActive)
          input.classList.toggle('bg-gray-100', !isActive)
        })
      }
    }
  }, [isActive, inputSectionId, hideInputWhenInactive])

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      handleSave()
    }
  }

  const togglePendingActive = () => {
    setPendingActiveState(!pendingActiveState)
  }

  const togglePendingRequired = () => {
    setPendingRequiredState(!pendingRequiredState)
  }

  return (
    <div className={`flex items-center p-[8px] text-[14px] font-[500] ${className}`}>
      <div className="relative flex h-[24px] items-center gap-1">
        <button
          type="button"
          className={`cursor-pointer rounded px-0.5 hover:bg-gray-100`}
          style={{ height: "20px" }}
          onClick={() => {
            setTempValue(value)
            setPendingActiveState(isActive)
            setPendingRequiredState(isRequired)
            setIsModalOpen(true)
          }}
        >
          {value}
          {(showAsterisk || isRequired) && <span className="text-red-600">*</span>}
        </button>

        {/* Modal */}
        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
            <div className="relative mx-4 w-full max-w-md rounded-lg bg-white p-6">
              <button
                className="absolute right-2 top-2 h-auto w-6 rounded-md hover:bg-gray-200 text-center text-xl text-gray-500 hover:text-gray-700"
                onClick={() => setIsModalOpen(false)}
              >
                &times;
              </button>

              <h3 className="mb-4 text-lg font-medium">Edit Label</h3>

              <input
                className="w-full rounded border border-gray-300 px-3 py-2 text-[14px] leading-normal outline-none focus:border-transparent focus:ring-2 focus:ring-blue-500"
                autoFocus
                value={tempValue}
                onChange={(e) => setTempValue(e.target.value)}
                onKeyDown={handleKeyDown}
              />

              <div className="mt-4 space-y-4">
                {inputSectionId && (
                  <div className="flex items-center justify-between">
                    <label className="flex cursor-pointer items-center">
                      <span className="mr-3 text-sm font-medium text-gray-700">
                        {hideInputWhenInactive ? 'Show Input Field' : 'Enable Input Field'}
                      </span>
                      <div className="relative">
                        <input 
                          type="checkbox" 
                          className="sr-only" 
                          checked={pendingActiveState} 
                          onChange={togglePendingActive} 
                        />
                        <div className={`block h-6 w-10 rounded-full transition-colors ${pendingActiveState ? "bg-blue-500" : "bg-gray-300"}`}></div>
                        <div
                          className={`absolute left-1 top-1 h-4 w-4 rounded-full bg-white transition-transform ${pendingActiveState ? "translate-x-4" : ""}`}
                        ></div>
                      </div>
                    </label>
                  </div>
                )}

                <div className="flex items-center justify-between">
                  <label className="flex cursor-pointer items-center">
                    <span className="mr-3 text-sm font-medium text-gray-700">
                      Required Field
                    </span>
                    <div className="relative">
                      <input 
                        type="checkbox" 
                        className="sr-only" 
                        checked={pendingRequiredState} 
                        onChange={togglePendingRequired} 
                      />
                      <div className={`block h-6 w-10 rounded-full transition-colors ${pendingRequiredState ? "bg-blue-500" : "bg-gray-300"}`}></div>
                      <div
                        className={`absolute left-1 top-1 h-4 w-4 rounded-full bg-white transition-transform ${pendingRequiredState ? "translate-x-4" : ""}`}
                      ></div>
                    </div>
                  </label>
                </div>
              </div>

              <div className="mt-4 flex justify-end space-x-2">
                <button
                  className="rounded px-4 py-2 text-sm text-gray-600 hover:bg-gray-100"
                  onClick={() => setIsModalOpen(false)}
                >
                  Cancel
                </button>
                <button
                  className="rounded bg-blue-500 px-4 py-2 text-sm text-white hover:bg-blue-600"
                  onClick={handleSave}
                >
                  Save
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default EditableLabel

// "use client"
// import { KeyboardEvent, useState, useEffect } from "react"

// interface EditableLabelProps {
//   value: string
//   onChange: (value: string) => void
//   showAsterisk?: boolean
//   className?: string
//   inputSectionId?: string
//   initiallyActive?: boolean
//   hideInputWhenInactive?: boolean
//   onActiveChange?: (isActive: boolean) => void
// }

// const EditableLabel: React.FC<EditableLabelProps> = ({ 
//   value, 
//   onChange, 
//   showAsterisk = false, 
//   className = "",
//   inputSectionId,
//   initiallyActive = true,
//   hideInputWhenInactive = false,
//   onActiveChange
// }) => {
//   const [isModalOpen, setIsModalOpen] = useState<boolean>(false)
//   const [tempValue, setTempValue] = useState<string>(value)
//   const [isActive, setIsActive] = useState<boolean>(initiallyActive)
//   const [pendingActiveState, setPendingActiveState] = useState<boolean>(initiallyActive)

//   // Apply changes only after saving
//   const handleSave = () => {
//     if (tempValue.trim() !== "") {
//       onChange(tempValue)
//     }
//     setIsActive(pendingActiveState) // Apply the pending active state
//     if (onActiveChange) {
//       onActiveChange(pendingActiveState)
//     }
//     setIsModalOpen(false)
//   }

//   // Update the DOM when isActive changes
//   useEffect(() => {
//     if (inputSectionId) {
//       const inputSection = document.getElementById(inputSectionId)
//       if (!inputSection) {
//         console.warn(`Input section with ID ${inputSectionId} not found`)
//         return
//       }

//       if (hideInputWhenInactive) {
//         inputSection.style.display = isActive ? '' : 'none'
//       } else {
//         const inputs = inputSection.querySelectorAll('input, select, textarea')
//         inputs.forEach(input => {
//           if (input instanceof HTMLInputElement || 
//               input instanceof HTMLSelectElement || 
//               input instanceof HTMLTextAreaElement) {
//             input.disabled = !isActive
//           }
//           input.classList.toggle('opacity-70', !isActive)
//           input.classList.toggle('bg-gray-100', !isActive)
//         })
//       }
//     }
//   }, [isActive, inputSectionId, hideInputWhenInactive])

//   const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
//     if (e.key === "Enter") {
//       handleSave()
//     }
//   }

//   const togglePendingActive = () => {
//     setPendingActiveState(!pendingActiveState)
//   }

//   return (
//     <div className={`flex items-center p-[8px] text-[14px] font-[500] ${className}`}>
//       <div className="relative flex h-[24px] items-center gap-1">
//         <button
//           type="button"
//           className={`cursor-pointer rounded px-0.5 hover:bg-gray-100`}
//           style={{ height: "20px" }}
//           onClick={() => {
//             setTempValue(value)
//             setPendingActiveState(isActive) // Reset pending state to current state when opening modal
//             setIsModalOpen(true)
//           }}
//         >
//           {value}
//         </button>
//         {showAsterisk && <span className="text-red-600">*</span>}

//         {/* Modal */}
//         {isModalOpen && (
//           <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
//             <div className="relative mx-4 w-full max-w-md rounded-lg bg-white p-6">
//               <button
//                 className="absolute right-2 top-2 h-6 w-6 rounded-md bg-gray-200 text-center text-xl text-gray-500 hover:text-gray-700"
//                 onClick={() => setIsModalOpen(false)}
//               >
//                 &times;
//               </button>

//               <h3 className="mb-4 text-lg font-medium">Edit Label</h3>

//               <input
//                 className="w-full rounded border border-gray-300 px-3 py-2 text-[14px] leading-normal outline-none focus:border-transparent focus:ring-2 focus:ring-blue-500"
//                 autoFocus
//                 value={tempValue}
//                 onChange={(e) => setTempValue(e.target.value)}
//                 onKeyDown={handleKeyDown}
//               />

//               {inputSectionId && (
//                 <div className="mt-4 flex items-center">
//                   <label className="flex cursor-pointer items-center">
//                     <span className="mr-3 text-sm font-medium text-gray-700">
//                       {hideInputWhenInactive ? 'Show Input Field' : 'Enable Input Field'}
//                     </span>
//                     <div className="relative">
//                       <input 
//                         type="checkbox" 
//                         className="sr-only" 
//                         checked={pendingActiveState} 
//                         onChange={togglePendingActive} 
//                       />
//                       <div className={`block h-6 w-10 rounded-full transition-colors ${pendingActiveState ? "bg-blue-500" : "bg-gray-300"}`}></div>
//                       <div
//                         className={`absolute left-1 top-1 h-4 w-4 rounded-full bg-white transition-transform ${pendingActiveState ? "translate-x-4" : ""}`}
//                       ></div>
//                     </div>
//                   </label>
//                 </div>
//               )}

//               <div className="mt-4 flex justify-end space-x-2">
//                 <button
//                   className="rounded px-4 py-2 text-sm text-gray-600 hover:bg-gray-100"
//                   onClick={() => setIsModalOpen(false)}
//                 >
//                   Cancel
//                 </button>
//                 <button
//                   className="rounded bg-blue-500 px-4 py-2 text-sm text-white hover:bg-blue-600"
//                   onClick={handleSave}
//                 >
//                   Save
//                 </button>
//               </div>
//             </div>
//           </div>
//         )}
//       </div>
//     </div>
//   )
// }

// export default EditableLabel