import React, { useEffect, useState } from "react"
import UseInput from "../../../../../../../../../components/misc/pureComponents/textinput/InputHook"
import TextArea from "../../../../../../../../../components/misc/pureComponents/textinput/TextArea"
import UseSelect from "./../../../../../../../../../components/misc/pureComponents/textinput/UseSelect"
import { useDispatch, useSelector } from "react-redux"
import { ItemMaster } from "../../../../../../../../../components/misc/pureComponents/constants/apiConstant"
import useApiFetch from "../../../../../../../../../customHook/useApiFetch"
import {
  LeftFormData,
  MfgPartNumber,
  newFormData,
  setCostDrawer,
  setEditDetForm,
  setField,
} from "../../../../redux/pmSlice"
import Modal from "../../../../../../../../../components/misc/pureComponents/modal/Modal"
import { FaCircleInfo } from "react-icons/fa6"
import RightDrawer from "../../../../../../../../../components/misc/pureComponents/rightdrawer/RightDrawer"
import PMCostDrawer from "./PMCostDrawer"
import EditableLabel from "../../../../../../../../../components/misc/globalComponents/label/EditableLabel"
// import EditableLabel from "../../../EditableLabel"

const PMDetailLeft = ({
  partName,
  setPartName,
  partNumber,
  setPartNumber,
  mfgPartNumber,
  setMfgPartNumber,
  description,
  setDescription,
  partCase,
  setPartCase,
  warID,
  setWarId,
  cost,
  setCost,
  price,
  setPrice,
  barcode,
  setBarcode,
  partESN,
  setPartESN,
  isError,
  verifiedCode,
  countryOrigin,
  setCountryOrigin,
}) => {
  //states
  const [selectedValue, setSelectedValue] = useState("")
  const [validation, setValidation] = useState(true)
  const [ohQty, setOhQty] = useState("")
  const [avlQty, setAvlQty] = useState("")
  // const [costDrawer, setCostDrawer] = useState();
  const getWarehouse = useSelector((state) => state.commonSlices.getWarehouse)

  const editDetForm = useSelector((state) => state.pmSlices.editDetForm)
  const costDrawer = useSelector((state) => state.pmSlices.costDrawer)
  const landCost = useSelector((state) => state.pmSlices.landCost)
  const listPrice = useSelector((state) => state.pmSlices.listPrice)
  const PARWAR_ID = editDetForm?.PAR_WAR_ID
  let [error, sendRequest] = useApiFetch()
  const dispatch = useDispatch()
  const token = typeof window !== "undefined" ? localStorage.getItem("tokenSession") : null

  const [eMessage, setEMessage] = useState("")
  const [isEMessage, setIsErrorMessage] = useState(false)

  const handlePartChange = (e) => {
    // const pNumber = e.target.value;
    setPartNumber(e.target.value)

    const payloadUniquePart = {
      data: {
        CODE: e.target.value.toString(),
        TYPE: "SKU",
      },
      method: "GetCodeUniqueValidation",
      tid: "144",
      type: "rpc",
      username: "admin",
    }
    sendRequest(ItemMaster.GetCodeUniqueValidation, "POST", payloadUniquePart, getPartNumber, token)
  }

  const getPartNumber = (data) => {
    if (data?.Result[0].VALIDATION_RESULT === "TRUE") {
      setValidation(true)
    } else {
      setValidation(false)
    }
  }

  const handleMfgPartChange = (e) => {
    setMfgPartNumber(e.target.value)
  }
  const handleDecription = (e) => {
    setDescription(e.target.value)
  }
  const handleNameChange = (e) => {
    setPartName(e.target.value)
  }
  const handleCaseChange = (e) => {
    setPartCase(e.target.value)
  }
  const handleESN = (e) => {
    setPartESN(e.target.value)
  }

  const handleCost = () => {
    dispatch(setCostDrawer(false))
  }

  const handleCostBlur = () => {
    if (cost) {
      const parsedCost = parseFloat(cost).toFixed(2)
      setCost(parsedCost)
    }
  }
  const handlePrice = (e) => {
    dispatch(setCostDrawer(false))
  }
  const handlePriceBlur = () => {
    if (price) {
      const parsedPrice = parseFloat(price).toFixed(2)
      setPrice(parsedPrice)
    }
  }
  const handleBarcode = (e) => {
    setBarcode(e.target.value)
  }

  const handleSelectWarehouse = (e) => {
    setWarId(e.target.value)
  }

  // Editable Labels
  const [labelTexts, setLabelTexts] = useState({
    partNumber: "Part",
    mfgPartNumber: "Mfg Part",
    partName: "Name",
    description: "Short Description",
    barcode: "Barcode",
    partCase: "Case UPC",
    partESN: "ESN",
    countryOrigin: "Country Of Origin",
    warehouse: "Warehouse",
    cost: "Cost",
    price: "Price",
    ohQty: "OH Qty",
    avlQty: "Avl Qty",
  })

  // const EditableLabel = ({ value, onChange, showAsterisk = false, className = "" }) => {
  //   const [isEditing, setIsEditing] = useState(false)
  //   const [tempValue, setTempValue] = useState(value)

  //   const handleSave = () => {
  //     if (tempValue.trim() !== "") {
  //       onChange(tempValue)
  //     }
  //     setIsEditing(false)
  //   }

  //   return (
  //     <div className={`flex items-center p-[8px] text-[14px] font-[500] ${className}`}>
  //       <div className="flex h-[24px] items-center gap-1">
  //         {isEditing ? (
  //           <>
  //             <input
  //               className="min-w-[40px] rounded border border-gray-300 px-1 py-0 text-[14px] leading-normal outline-none"
  //               style={{ height: "40px" }}
  //               autoFocus
  //               value={tempValue}
  //               onChange={(e) => setTempValue(e.target.value)}
  //               onBlur={handleSave}
  //               onKeyDown={(e) => e.key === "Enter" && handleSave()}
  //             />
  //             {showAsterisk && <span className="text-red-600">*</span>}
  //           </>
  //         ) : (
  //           <>
  //             <span
  //               className="cursor-pointer rounded px-[2px] py-0 leading-normal hover:bg-gray-100"
  //               style={{ height: "20px", display: "inline-flex", alignItems: "center" }}
  //               onClick={() => setIsEditing(true)}
  //             >
  //               {value}
  //             </span>
  //             {showAsterisk && <span className="text-red-600">*</span>}
  //           </>
  //         )}
  //       </div>
  //     </div>
  //   )
  // }

  //Arrays

  const options = [
    { id: "1", label: "Canada" },
    { id: "2", label: "USA" },
    // { id: "3", label: "Option 3" },
  ]
  const ohPayload = {
    data: {
      WAR_ID: warID,
      PAR_ID: editDetForm?.PAR_ID,
    },
    action: "InventoryWeb",
    method: "GetPartOnhandAvlQty",
    username: "admin",
    type: "rpc",
    tid: "144",
  }
  const handleOhAvlQty = (data) => {
    // console.log("oh: ", data?.Result?.ONHAND_QUANTITY);
    // console.log("oh: ", data?.Result);
    setOhQty(data?.Result[0]?.ONHAND_QUANTITY)
    setAvlQty(data?.Result[0]?.AVL_QUANTITY)
  }
  useEffect(() => {
    if (PARWAR_ID !== warID) {
      sendRequest(ItemMaster.GetPartOnhandAvlQty, "POST", ohPayload, handleOhAvlQty, token)
    }
  }, [warID])
  // console.log("oh and avl: ", ohQty, avlQty);

  return (
    <div className="mx-auto h-full w-full rounded-[6px] border border-customgreen bg-[#E1EFF2] px-20 py-10 tablet:w-full">
      <div className="mb-[12px] grid grid-cols-[170px_auto]">
        {/* <label className="p-[8px] text-[14px] font-[500]" htmlFor="code">
          Part <span className="text-red-600">*</span>
        </label> */}
        <EditableLabel
          value={labelTexts.partNumber}
          onChange={(newText) => setLabelTexts({ ...labelTexts, partNumber: newText })}
          showAsterisk={true}
        />
        <UseInput
          type="text"
          isRequired={true}
          value={partNumber}
          onChange={handlePartChange}
          placeholder="Part"
          disabled={editDetForm?.PAR_CODE && verifiedCode?.ALLOW_ADMIN_OVERRIDE != "Y" ? true : false}
        />
        {isError && !partNumber && (
          <div className="relative left-[170px] flex items-center gap-2 text-[14px] text-customblack">
            <FaCircleInfo />
            <span className="text-red-500">Part Number required</span>
          </div>
        )}
        {!validation && partNumber && (
          <div className="relative left-[170px] flex items-center gap-2 text-[14px] text-customblack">
            <FaCircleInfo />
            <span className="text-red-500">Invalid Part Number </span>
          </div>
        )}
      </div>
      <div className="mb-[12px] grid grid-cols-[170px_auto]">
        {/* <label className="p-[8px] text-[14px] font-[500]" htmlFor="code">
          Mfg Part <span className="text-red-600">*</span>
        </label> */}
        <EditableLabel
          value={labelTexts.mfgPartNumber}
          onChange={(newText) => setLabelTexts({ ...labelTexts, mfgPartNumber: newText })}
          showAsterisk={true}
        />
        <UseInput
          type="text"
          value={mfgPartNumber}
          placeholder="Mfg Part"
          isRequired={true}
          onChange={handleMfgPartChange}
        />
        {isError && !mfgPartNumber && (
          <div className="relative left-[170px] flex items-center gap-2 text-[14px] text-customblack">
            <FaCircleInfo />
            <span className="text-red-500">Mfg is required</span>
          </div>
        )}
      </div>

      <div className="mb-[12px] grid grid-cols-[170px_auto]">
        {/* <label className="p-[8px] text-[14px] font-[500]" htmlFor="code">
          Name<span className="text-red-600">*</span>
        </label> */}
        <EditableLabel
          value={labelTexts.partName}
          onChange={(newText) => setLabelTexts({ ...labelTexts, partName: newText })}
          showAsterisk={true}
        />
        <UseInput type="text" isRequired={true} value={partName} placeholder="Name" onChange={handleNameChange} />
        {isError && !partName && (
          <div className="relative left-[170px] flex items-center gap-2 text-[14px] text-customblack">
            <FaCircleInfo />
            <span className="text-red-500">Please enter name</span>
          </div>
        )}
      </div>
      <div className="mb-[12px] grid grid-cols-[170px_auto]">
        {/* <label className="p-[8px] text-[14px] font-[500]" htmlFor="code">
          Short Description<span className="text-red-600">*</span>
        </label> */}
        <EditableLabel
          value={labelTexts.description}
          onChange={(newText) => setLabelTexts({ ...labelTexts, description: newText })}
          showAsterisk={true}
        />
        <TextArea onChange={handleDecription} isRequired={true} value={description} placeholder="Description" />
        {isError && !description && (
          <div className="relative left-[170px] flex items-center gap-2 text-[14px] text-customblack">
            <FaCircleInfo />
            <span className="text-red-500">Description is required</span>
          </div>
        )}
      </div>
      <div className="mb-[12px] grid grid-cols-[170px_auto]">
        {/* <label className="p-[8px] text-[14px] font-[500]" htmlFor="code">
          Barcode <span className="text-red-600">*</span>
        </label> */}
        <EditableLabel
          value={labelTexts.barcode}
          onChange={(newText) => setLabelTexts({ ...labelTexts, barcode: newText })}
          showAsterisk={true}
        />
        <UseInput type="text" isRequired={true} value={barcode} onChange={handleBarcode} placeholder="Barcode" />
        {isError && !barcode && (
          <div className="relative left-[170px] flex items-center gap-2 text-[14px] text-customblack">
            <FaCircleInfo />
            <span className="text-red-500">Barcode is required</span>
          </div>
        )}
      </div>
      <div className="mb-[12px] grid grid-cols-[170px_auto]">
        {/* <label className="p-[8px] text-[14px] font-[500]" htmlFor="code">
          Case UPC <span className="text-red-600">*</span>
        </label> */}
        <EditableLabel
          value={labelTexts.partCase}
          onChange={(newText) => setLabelTexts({ ...labelTexts, partCase: newText })}
          showAsterisk={true}
        />
        <UseInput type="text" isRequired={true} value={partCase} onChange={handleCaseChange} placeholder="Case UPC" />
        {isError && !partCase && (
          <div className="relative left-[170px] flex items-center gap-2 text-[14px] text-customblack">
            <FaCircleInfo />
            <span className="text-red-500">Case UPC is required</span>
          </div>
        )}
      </div>
      <div className="mb-[12px] grid grid-cols-[170px_auto]">
        {/* <label className="p-[8px] text-[14px] font-[500]" htmlFor="code">
          ESN
        </label> */}

        <EditableLabel
          value={labelTexts.partESN}
          onChange={(newText) => setLabelTexts({ ...labelTexts, partESN: newText })}
          showAsterisk={false}
        />

        <UseInput type="text" placeholder="ESN" value={partESN} onChange={handleESN} />
      </div>
      <div className="mb-[12px] grid grid-cols-[170px_auto]">
        {/* <label className="p-[8px] text-[14px] font-[500]" htmlFor="code">
          Country Of Origins
        </label> */}
        <EditableLabel
          value={labelTexts.countryOrigin}
          onChange={(newText) => setLabelTexts({ ...labelTexts, countryOrigin: newText })}
          showAsterisk={false}
        />
        <UseSelect
          options={options}
          optionKeyId="id"
          optionKeyValue="label"
          value={countryOrigin}
          onChange={(e) => setCountryOrigin(e.target.value)}
          placeholder="Please Select"
        />
      </div>
      <div className="relative mb-[12px] grid grid-cols-[170px_auto]">
        {/* <label className="p-[8px] text-[14px] font-[500]" htmlFor="code">
          Warehouse
        </label> */}
        <EditableLabel
          value={labelTexts.warehouse}
          onChange={(newText) => setLabelTexts({ ...labelTexts, warehouse: newText })}
          showAsterisk={false}
        />

        <UseSelect
          options={getWarehouse}
          optionKeyId="WAR_ID"
          optionKeyValue="WAREHOUSE"
          value={warID}
          onChange={handleSelectWarehouse}
          placeholder="OVERALL"
        />
      </div>
      <div className="mb-[12px] grid grid-cols-[1.3fr_1fr] justify-between">
        <div className="grid grid-cols-[170px_auto]">
          {/* <label className="p-[8px] text-[14px] font-[500]" htmlFor="code">
            Cost <span className="text-red-600">*</span>
          </label> */}
          <EditableLabel
            value={labelTexts.cost}
            onChange={(newText) => setLabelTexts({ ...labelTexts, cost: newText })}
            showAsterisk={true}
          />

          <UseInput
            type="text"
            disabled={!costDrawer ? true : false}
            placeholder="Cost"
            value={landCost}
            onClick={handleCost}
            // onChange={handleCost}
            onBlur={handleCostBlur}
          />
          {isError && !landCost && (
            <div className="relative left-[170px] flex items-center gap-2 text-[14px] text-customblack">
              <FaCircleInfo />
              <span className="text-red-500">Cost is required</span>
            </div>
          )}
        </div>
        <div>
          <div className="grid grid-cols-[90px_auto]">
            {/* <label className="w-[90px] p-[8px] text-[14px] font-[500]" htmlFor="code">
              Price <span className="text-red-600">*</span>
            </label> */}
            <EditableLabel
              value={labelTexts.price}
              onChange={(newText) => setLabelTexts({ ...labelTexts, price: newText })}
              showAsterisk={true}
            />
            <UseInput
              type="text"
              disabled={!costDrawer ? true : false}
              placeholder="Price"
              value={listPrice}
              onClick={handlePrice}
              onBlur={handlePriceBlur}
            />
          </div>
          {isError && !listPrice && (
            <div className="relative left-[90px] flex items-center gap-2 text-[14px] text-customblack">
              <FaCircleInfo />
              <span className="w-full text-red-500">Price is required</span>
            </div>
          )}
        </div>
        {listPrice && landCost && Number(listPrice) < Number(landCost) && (
          <div className="relative left-[170px] flex items-center gap-2 text-[14px] text-customblack">
            <FaCircleInfo />
            <span className="text-red-500">Price should not be less than cost</span>
          </div>
        )}
      </div>
      <div className="mb-[12px] grid grid-cols-[1.3fr_1fr] justify-between">
        <div className="grid grid-cols-[170px_auto]">
          {/* <label className="p-[8px] text-[14px] font-[500]" htmlFor="code">
            OH Qty
          </label> */}
          <EditableLabel
            value={labelTexts.ohQty}
            onChange={(newText) => setLabelTexts({ ...labelTexts, ohQty: newText })}
            showAsterisk={false}
          />
          <UseInput
            type="text"
            disabled={true}
            value={ohQty || editDetForm?.OH_QUANTITY}
            placeholder="OH Qty"

            // onChange={handlePrice}
            // onBlur={handlePriceBlur}
          />
        </div>
        <div>
          <div className="grid grid-cols-[90px_auto]">
            <label className="w-[90px] p-[8px] text-[14px] font-[500]" htmlFor="code">
              Avl Qty
            </label>
            <UseInput
              type="text"
              disabled={true}
              value={avlQty || editDetForm?.QTY_AVAILABLE}
              placeholder="Avl Qty"

              // onChange={handleCost}
              // onBlur={handleCostBlur}
            />
          </div>
        </div>
      </div>

      {/* <PMCostDrawer /> */}

      {isEMessage && <Modal setIsErrorMessage={setIsErrorMessage} eMessage={eMessage} />}
    </div>
  )
}

export default PMDetailLeft
