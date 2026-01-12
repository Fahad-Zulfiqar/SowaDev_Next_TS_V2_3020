import React, { useState, useEffect, useRef } from "react"
import CreatableDropdown from "../../CreateAbleDropDownTemp"
import { useSelector, useDispatch } from "react-redux"
import { setNewItem } from "../../../redux/Purchase.slice"
import Dropdown, { OptionType } from "../../../../../../../../components/misc/pureComponents/dropdown/Dropdown"
import { getFocused, setsubGridActiveNewitems } from "../../../redux/Purchase.slice"
import Modal from "../../../../../../../../components/misc/pureComponents/modal/Modal"
import useApiFetch from "../../../../../../../../customHook/useApiFetch"
import { RootState } from "../../../../../../../../redux/store"
import { Option, PurchaseaddSubgridProps, SkuItem } from "../../../types/PurchaseForm"

// interface PurchaseaddSubgridProps {
//   title: string
//   id: string | number
// }

// interface SkuItem {
//   PAR_ID: string | number
//   PAR_CODE: string
//   DESCRIPTION: string
//   OH_QUANTITY: number
//   WAR_ID?: string | number
//   // Add other properties as needed
// }

// interface RowDataItem {
//   QUANTITY: string | number
//   PART_NUMBER: string
//   // Add other properties as needed
// }

// interface Option {
//   value: string
//   label: string
// }

const PurchaseaddSubgrid: React.FC<PurchaseaddSubgridProps> = ({ title, id }) => {
  // console.log('textid', id)
  const [zero, setZero] = useState<boolean>(false)
  const [disable, setDisable] = useState<boolean>(false)
  const [eMessage, setEMessage] = useState<string>("")
  const [isEMessage, setIsErrorMessage] = useState<boolean>(false)
  const [skuLotData, setSkuLotData] = useState<SkuItem[]>([])
  const [availableOptions, setAvailableOptions] = useState<SkuItem[]>([])
  const dropdownRef = useRef<any>(null) // Adjust type based on your Dropdown
  let [error, sendRequest] = useApiFetch()

  const dispatch = useDispatch()
  const postPurchaseD = useSelector((state: RootState) => state.PurchaseSlices.postPurchaseDetail)
  const rowData = useSelector((state: RootState) => state.PurchaseSlices.subGridState)
  const skuList = useSelector((state: RootState) => state.PurchaseSlices.skuList)
  const selectedVid = useSelector((state: RootState) => state.PurchaseSlices.selectedVid)
  const FormStatus = useSelector((state: RootState) => state.PurchaseSlices.FormStatus)
  const venderListData = useSelector((state: RootState) => state.PurchaseSlices.venderListData)
  const subGridActiveNewitems = useSelector((state: RootState) => state.PurchaseSlices.subGridActiveNewitems)
  const NewpostPurchaseOrder = useSelector((state: RootState) => state.PurchaseSlices.NewpostPurchaseOrder)

  const purchaseOrderDetails = useSelector((state: RootState) => state.PurchaseSlices.purchaseOrderDetails)
  const token = typeof window !== "undefined" ? localStorage.getItem("tokenSession") : null

  const baseUrl = `${process.env.NEXT_PUBLIC_REACT_APP_API_BASE_URL}Administration/GetPartLotAllList`

  // useEffect(() => {
  //   const dataPost = () => {
  //     const getAllTaskPOrder = (data) => {
  //       setSkuLotData(data)
  //     };

  //     skuList?.forEach((data) => {
  //       const payload = {
  //         data: {
  //           SEARCH: "",
  //           ORDER: "CODE ASC",
  //           RNUM_FROM: "1",
  //           RNUM_TO: "100",
  //           ACTIVE_FLAG: "Y",
  //           PAR_ID: data?.PAR_ID,
  //           PURGRO_ID: "",
  //           WAR_ID: data?.WAR_ID,
  //           EXPIRY_FLAG: "N",
  //         },
  //         action: "Administration",
  //         method: "GetPartLotAllList",
  //         username: "admin",
  //         type: "rpc",
  //         tid: "144",
  //       };
  //       sendRequest(baseUrl, "POST", payload, getAllTaskPOrder, token);
  //     });
  //   };
  //   dataPost();
  // }, []);

  const handleRefocusDropdown = () => {
    if (dropdownRef.current) {
      dropdownRef.current.focus()
      // alert("parent side focus dropdown pressed")
    }
  }
  // useEffect(() => {
  //   if (subGridActiveNewitems == true) {
  //     handleRefocusDropdown();
  //     dispatch(setsubGridActiveNewitems());
  //   }
  // }, [subGridActiveNewitems]);

  const handleCreateOption = (inputValue: string) => {
    const newOption: Option = {
      value: inputValue,
      label: inputValue,
    }
    // setOptions([...options, newOption]);   //pending fror review, unsused code
  }

  const handleChangeOption = (e: { value: string | number }) => {
    const slected = skuList.filter((data) => data.PAR_ID == e?.value)
    const data = {
      id: slected[0],
    }
    if (zero == false) {
      dispatch(setNewItem(data))
    }
  }

  useEffect(() => {
    const hasZeroCount = rowData.some((item) => parseInt(item.QUANTITY) === 0)
    // const hasZeroLot = dataDetails.some(item => item.LOT_NUMBER === null);

    // setLotZero(hasZeroLot)
    setZero(hasZeroCount)
  }, [rowData])

  const handleSelectedOptionChange = (option:OptionType) => {
    // console.log(option)

    const data = {
      id: option,
    }

    if (zero == false) {
      dispatch(setNewItem(data))
      dispatch(getFocused({ title: "Items", focus: false }))
    }
  }

  const handleOnFocus = () => {
    dispatch(getFocused({ title: "Items", focus: true }))
  }
  const handleOnBlur = () => {
    dispatch(getFocused({ title: "Items", focus: false }))
  }

  const getAvailableOptions = () => {
    return skuList.filter((item) => {
      return !rowData?.some((selectedItem) => selectedItem.PART_NUMBER === item.PAR_CODE)
    })
  }

  const availableLotList = getAvailableOptions()

  return (
    <div className="m-2">
      {/* <CreatableDropdown slectedOption={handleChangeOption} disableCheck={zero == false ? false : true} value={valSkuList} title={title} handleCreateOption={handleCreateOption}/> */}
      {
        <Dropdown
          options={availableLotList}
          optionKey1={["PAR_ID", "DESCRIPTION", "OH_QUANTITY"]}
          optionKey2="PAR_ID"
          onSelectedOptionChanged={handleSelectedOptionChange}
          placeholder={`+ Add Item`}
          inputClassName="w-full focus:outline-none hover:bg-transparent border border-transparent hover:border-gray-200 text-customblack text-[14px] leading-[21px] font-normal"
          dropdownClassName="w-[340px] bg-white border border-customGray rounded-[4px] mt-1 text-customblack shadow-md shadow-gray-400 text-left"
          // customFocusKey1="ctrlKey"
          customFocusKey="p"
          isDisabled={
            (zero == false && (FormStatus == "New" || venderListData.email != "")) || FormStatus == "Initiated"
              ? false
              : true
          }
          onNewOption={()=>{}}
          onClearInputValue={true}
          onHandleFocus={handleOnFocus}
          onHandleBlur={handleOnBlur}
          ref={dropdownRef}
          isCreateOption={false}
        />
      }

      {isEMessage && <Modal setIsErrorMessage={setIsErrorMessage} eMessage={eMessage} />}
    </div>
  )
}

export default PurchaseaddSubgrid
