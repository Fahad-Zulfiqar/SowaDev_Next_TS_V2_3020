"use client"
import React, { useState, useEffect } from "react"
import { RxCross1 } from "react-icons/rx"

import TextArea from "../../../../../../../components/misc/pureComponents/textinput/TextArea"

interface VoidCallProps {
  isOpen: boolean
  setOpen: (open: boolean) => void
  onClose: () => void
  heading: string
  onChangeComment: (comment: string) => void
  onSubmit: () => void
  cancelButtonRef?: React.RefObject<HTMLButtonElement> // Optional since it's not used in the component
}

function VoidCall({ isOpen, setOpen, onClose, heading, onChangeComment, onSubmit, cancelButtonRef }: VoidCallProps) {
  const [notes, setNotes] = useState<string>("")

  if (!isOpen) {
    return null
  }

  const handleInputChangeNotes = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setNotes(e.target.value)
    onChangeComment(e.target.value)
  }

  const postVoid = () => {
    onSubmit()
    setOpen(false)
  }

  return (
    <div className="fixed inset-0 z-30 flex items-center justify-center overflow-y-auto overflow-x-hidden bg-gray-50 bg-opacity-50 opacity-100 outline-none backdrop-blur-sm backdrop-filter focus:outline-none">
      <div className="relative mx-auto my-6 h-auto w-[90vw] rounded-lg border border-gray-200">
        <div className="rounded-md bg-white p-4 shadow-lg">
          <div className="flex items-start justify-between border-b-[1px] border-gray-300">
            <h3 className="poppins text-[24px] leading-[30px] text-customblack">{heading}</h3>
            <div className="mb-2 flex items-center justify-between">
              <button
                onClick={postVoid}
                className="mr-2 rounded-[4px] border border-gray-200 bg-customgreen p-2 text-sm text-white hover:bg-btnHoverGreen"
              >
                Continue
              </button>
              <button className="flex-col rounded-md text-gray-600 hover:bg-customGray" onClick={onClose}>
                <RxCross1 className="p-2 text-4xl" />
              </button>
            </div>
          </div>
          <div className="h-[40vh]">
            <TextArea
              label="Comments"
              // initialValue=""
              onChange={handleInputChangeNotes}
              value={notes}
              placeHolder="Comments"
            />
          </div>
        </div>
      </div>
    </div>
  )
}

export default VoidCall
