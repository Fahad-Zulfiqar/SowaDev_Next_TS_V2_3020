import React, { useEffect, useState } from "react"
import { useSelector, useDispatch } from "react-redux"
import { updatePurchaseSku } from "../../../redux/Purchase.slice"
import CreatAbleDropdown from "../../CreateAbleDropDownTemp"
import { RootState } from "../../../../../../../../redux/store"
import { DropdownOption, PurchaseGridSkuProps, SkuItem } from "../../../types/PurchaseFormGrid"

const PurchaseGridSku: React.FC<PurchaseGridSkuProps> = ({ data, rowData, index }) => {
  const [arr, setArr] = useState<SkuItem[]>([])
  const [arrT, setArrT] = useState<DropdownOption[]>([])
  const [options, setOptions] = useState<DropdownOption[]>([])
  const [selectedValue, setSelectedValue] = useState<string>(data || "")

  const dispatch = useDispatch()

  const skuList = useSelector((state: RootState) => state.PurchaseSlices.skuList)
  const checkUpdatelist = useSelector((state: RootState) => state.PurchaseSlices.postPurchaseDetail)
  const FormStatus = useSelector((state: RootState) => state.PurchaseSlices.FormStatus)

  // // console.log('checkUpdatelist' , checkUpdatelist);

  useEffect(() => {
    setArr(skuList)
  }, [skuList])
  useEffect(() => {
    if (arr.length > 0) {
      // Check if arr is not empty
      const sortedArr = [...arr] // Create a copy of arr
      sortedArr.sort((a, b) => {
        if (a.PAR_CODE === data) return -1 // 'Ali' comes before 'Ahmad' and 'Raza'
        if (b.PAR_CODE === data) return 1 // 'Ali' comes before 'Ahmad' and 'Raza'
        return 0 // Maintain order for other elements
      })

      const option: DropdownOption[] = sortedArr.map((dataa: SkuItem) => ({
        value: dataa.PAR_ID,
        label: dataa.PAR_CODE,
      }))
      setArrT(option) // Update the state with the sorted array
      //   // console.log('check options' , option);
    }
  }, [arr, data])

  // console.log('check sku index' , data , arrT);
  const setChange = (e: any) => {
    const slected = skuList.filter((data) => data.PAR_ID == e.target.value),
      data = {
        id: slected[0],
        indexR: index,
      }

    dispatch(updatePurchaseSku(data))
    // // console.log('slected sku data' , slected);
  }
  const handleCreateOption = (inputValue: string) => {
    const newOption = {
      value: inputValue,
      label: inputValue,
    }
    setOptions([...options, newOption])
  }

  const handleChangeOption = (e: any) => {
    const slected = skuList.filter((data) => data.PAR_ID == e.value),
      data = {
        id: slected[0],
        indexR: index,
      }

    dispatch(updatePurchaseSku(data))
    // // console.log('slected sku data' , slected);
  }
  return (
    <div className="flex h-full w-full items-center justify-center pr-2">
      {/* <MdOutlineKeyboardArrowDown  className='text-[25px] text-gray-500' /> */}

      <CreatAbleDropdown slectedOption={handleChangeOption} value={arrT} handleCreateOption={handleCreateOption} />

      {/* <select 
             onChange={setChange}
              className="block w-full mt-1 p-2 pr-8 flex-col rounded-md shadow-sm focus:outline-none "
               name=""
                id=""
                disabled={FormStatus == 'Initiated' ? false : true}
                >

                {
                    arr?.map((dataa , i) => {
                        return (
                            <option key={i} className={`my-4 text-[16px] font-bold `} value={dataa.PAR_ID}>{dataa.PAR_CODE}</option>

                        )
                    })
                }
            </select> */}
    </div>
  )
}

export default PurchaseGridSku
