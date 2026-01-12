import React, { useState, useEffect, useRef, Dispatch, SetStateAction } from "react"
// import CreatableDropdown from '../../CreateAbleDropDownTemp'
import { useSelector, useDispatch } from "react-redux"
// import { setNewItem, setSubNewItem, skuFilterData } from "../../redux/Purchase.slice";
import { setNewItem, setSubNewItem } from "../../redux/Purchase.slice"
import Dropdown from "../../../../../../../components/misc/pureComponents/dropdown/Dropdown"
import { getFocused, setsubGridActiveNewitems } from "../../redux/Purchase.slice"
import { RootState } from "../../../../../../../redux/store"

interface PurchaseAddSubGridProps {
  title: string
  id: number
}
interface DropdownOption {
  PAR_CODE?: string
  PAR_ID?: string
  PO_NUMBER?: string
  SUPPLIER?: string
  VEN_ID?: string
  [key: string]: any
  option?: string
}
const PurchaseAddSubGrid: React.FC<PurchaseAddSubGridProps> = ({ title, id }) => {
  const [zero, setZero] = useState<boolean>(false)
  const [disable, setDisable] = useState<boolean>(false)
  const dropdownRef = useRef<HTMLInputElement>(null)
  const dispatch = useDispatch()
  const valSkuList = useSelector((state: RootState) => state.PurchaseSlices.valSkuList)
  const subData = useSelector((state: RootState) => state.PurchaseSlices.subData)
  const skuList = useSelector((state: RootState) => state.PurchaseSlices.skuList)
  // const filterSkuData = useSelector((state: RootState) => state.PurchaseSlices.filterSkuData);   //pending for reciew, this wasnt used
  const selectedVid = useSelector((state: RootState) => state.PurchaseSlices.selectedVid)
  const selectedSubOrderId = useSelector((state: RootState) => state.PurchaseSlices.selectedSubOrderId)
  const subGridActiveNewitems = useSelector((state: RootState) => state.PurchaseSlices.subGridActiveNewitems)
  const Ven_id = useSelector((state: RootState) => state.PurchaseSlices.newPurchaseForm)
  const subGridStatus = useSelector((state: RootState) => state.PurchaseSlices.subGridStatus)
  const VEN_ID = Ven_id.data.VEN_ID

  const purchaseOrder = subData.filter((item) => item.id === id)
  const purchaseOrderDetails = purchaseOrder[0]?.product
  // const subData = useSelector((state) => state.PurchaseSlices.subData);
  //console.log('action check subData' , subData);
  // // console.log('check active true VEN ID' ,VEN_ID);
  // // console.log('check active true VEN option' , Ven_option);
  // // console.log('check active true' , skuList);

  const handleRefocusDropdown = () => {
    if (dropdownRef.current) {
      dropdownRef.current.focus()
      // alert("parent side focus dropdown pressed")
    }
  }

  useEffect(() => {
    if (subGridActiveNewitems == true) {
      handleRefocusDropdown()
      dispatch(setsubGridActiveNewitems(null))
    }
  }, [subGridActiveNewitems])
  interface Option {
    value: string
    label: string
  }

  // const handleCreateOption = (inputValue) => {
  //   const newOption = {
  //     value: inputValue,
  //     label: inputValue,
  //   };
  //   setOptions([...options, newOption]);
  // };

  // // above code was replaced with below... pending for review

  const handleCreateOption = (inputValue: string, setOptions: Dispatch<SetStateAction<Option[]>>): void => {
    const newOption: Option = {
      value: inputValue,
      label: inputValue,
    }
    setOptions((prevOptions) => [...prevOptions, newOption])
  }

  const handleChangeOption = (e: any) => {
    // // console.log("if it running check " , e);
    const slected = skuList.filter((data) => data.PAR_ID == e?.value)
    const data = {
      id: slected[0],
    }
    if (zero == false) {
      dispatch(setNewItem(data))
    }
  }

  interface Product {
    QUANTITY: number
    // Add other product properties here if needed
  }

  interface SubDataItem {
    id: string | number // Adjust type based on your actual data
    product: Product[]
    // Add other item properties here if needed
  }

  useEffect(() => {
    subData?.forEach((item: SubDataItem) => {
      if (item.id == selectedSubOrderId) {
        item.product.forEach((pro: Product) => {
          if (pro.QUANTITY == 0) {
            setZero(true)
          } else {
            setZero(false)
          }
        })
      }
    })

    // const hasZeroCount = purchaseOrder.product != undefined && purchaseOrder.product.some((item) => {parseInt(item.QUANTITY) == 0});
    // // const hasZeroLot = dataDetails.some(item => item.LOT_NUMBER === null);
    // console.log(hasZeroCount, "Zero and rowdata");
    // // setLotZero(hasZeroLot);
    // setZero(hasZeroCount);
    // // console.log('// console if has zero' , hasZeroLot , hasZeroCount , dataDetails);
  }, [subData])

  interface SelectedOption {
    value: string | number
    label?: string // Common if using select components
    // Add other properties if needed
  }

  const handleSelectedOptionChange = (option: DropdownOption) => {
    const data = {
      id: option,
      Pid: id,
    }

    //   console.log('check log for change drop down' , data);

    if (zero == false) {
      console.log(data, "Data")
      dispatch(setSubNewItem(data))
      // dispatch(getFocused({title:"Items" , focus:false}))
    }
  }

  const handleOnFocus = () => {
    // // console.log('log focus');
    dispatch(getFocused({ title: "Items", focus: true }))
  }
  const handleOnBlur = () => {
    // // console.log('log blur');
    dispatch(getFocused({ title: "Items", focus: false }))
  }

  interface SkuItem {
    PAR_CODE: string
    // Add other properties of skuList items here
  }

  interface PurchaseOrderItem {
    PART_NUMBER: string
    // Add other properties of purchaseOrderDetails items here
  }

  const getAvailableOptions = (list: SkuItem[]): SkuItem[] => {
    return skuList.filter((item: SkuItem) => {
      return !purchaseOrderDetails?.some(
        (selectedItem: PurchaseOrderItem) => selectedItem.PART_NUMBER === item.PAR_CODE
      )
    })
  }

  const availableLotList = getAvailableOptions(skuList)

  return (
    <div className="m-2">
      {(subGridStatus == "Initiated" || subGridStatus == "New") && zero == false ? (
        <Dropdown
          options={availableLotList}
          optionKey1={["PAR_ID", "DESCRIPTION", "OH_QUANTITY"]}
          optionKey2="PAR_ID"
          onSelectedOptionChanged={handleSelectedOptionChange}
          placeholder="+ Add Item"
          inputClassName="w-full  focus:outline-none hover:bg-transparent border border-transparent hover:border-gray-200 text-customblack text-[14px] leading-[21px] font-normal"
          dropdownClassName="w-[280px] bg-white border border-customGray  rounded-[4px] mt-1 text-customblack shadow-md shadow-gray-400 text-left"
          // customFocusKey1="ctrlKey"
          customFocusKey="p"
          isDisabled={zero == false ? false : true}
          onClearInputValue={true}
          onHandleFocus={handleOnFocus}
          onHandleBlur={handleOnBlur}
          ref={dropdownRef}
          isCreateOption={false}
        />
      ) : (
        <span className="text-gray-400 line-through">+ Add Item</span>
      )}
    </div>
  )
}

export default PurchaseAddSubGrid
