import React from "react"
import UseInput from "../../../../../../../../components/misc/pureComponents/textinput/InputHook"
import DropdownMenu from "../../../../../../../../components/misc/pureComponents/buttons/DropdownMenu"
import { useSelector } from "react-redux"
import { RootState } from "../../../../../../../../redux/store"

const UpdateWarehouseLoc: React.FC = () => {
  const locationList = useSelector((state: RootState) => state.warehouseSlice.locationList)
  return (
    <div className="my-4 flex flex-col">
      <DropdownMenu label="Update" handleClick={() => {}} Icon setIsOpen isOpen />
      <div className="my-4 flex gap-5">
        <div className="flex items-center gap-2">
          <label className="p-[8px] text-[14px] font-[500]" htmlFor="Partner ID">
            Section
          </label>
          <UseInput
            type="text"
            placeholder="Partner ID"
            value=""
            onChange={() => {}}
            id=""
            onClick={()=>{}}
            disabled
            isRequired
            onBlur= {() => {}}
            name=''
            inputClassName=''
            checked
            step=''
          />
        </div>
        <div className="flex gap-2">
          <label className="p-[8px] text-[14px] font-[500]" htmlFor="Partner ID">
            Row
          </label>
          <UseInput
            type="text"
            placeholder="Partner ID"
            // value={location?.}
            // onChange={handlePartner}
            // disabled={SPS === "SPS" ? false : true}
            onChange={() => {}}
            id=""
            onClick={() => {}}
            disabled
            isRequired
            onBlur={() => {}}
            name=''
            inputClassName=''
            checked
            step=''
            value=''
          />
        </div>
        <div className="flex gap-2">
          <label className="p-[8px] text-[14px] font-[500]" htmlFor="Partner ID">
            Bin
          </label>
          <UseInput
            type="text"
            placeholder="Partner ID"
            // value={partnerId}
            // onChange={handlePartner}
            // disabled={SPS === "SPS" ? false : true}
            onChange={() => {}}
            id=''
            onClick={() => {}}
            disabled
            isRequired
            onBlur={() => {}}
            name=""
            inputClassName=""
            checked
            step=""
            value=''
          />
        </div>
      </div>
    </div>
  )
}

export default UpdateWarehouseLoc
