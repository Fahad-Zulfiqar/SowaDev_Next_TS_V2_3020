import React, { useEffect, useState } from "react"
import { FaAngleDown } from "react-icons/fa"
import { FaPencil } from "react-icons/fa6"
import UseInput from "../../../../../../../../../components/misc/pureComponents/textinput/InputHook"
import ToggleSwitch from "../../../../../../../../../components/misc/pureComponents/textinput/toggleswitch/ToggleSwitch"
import UseSelect from "../../../../../../../../../components/misc/pureComponents/textinput/UseSelect"
import { useDispatch, useSelector } from "react-redux"
import { RightFormData, setDetailFormData, newFormData, setField } from "../../../../redux/pmSlice"
import useApiFetch from "../../../../../../../../../customHook/useApiFetch"
import EditableLabel from "../../../../../../../../../components/misc/globalComponents/label/EditableLabel"
// import EditableLabel from "../../../EditableLabel"

const PMDetailRight = ({
  dimensionH,
  setDimensionH,
  dimensionL,
  setDimensionL,
  dimensionW,
  setDimensionW,
  uow,
  setUoW,
  uom,
  setUoM,
  active,
  setActive,
  restricted,
  setRestricted,
  clearance,
  setClearance,
  setUoWBW,
  setUoWSW,
  uowBW,
  uowSW,
  manageStockFlag,
  setManageStockFlag,
  setAllowBackOFlag,
  allowBackOFlag,
  setShopSupplyFlag,
  shopSupplyFlag,
  setConUom,
  conUom,
  oHQty,
  setOhQty,
  weight,
  setWeight,
  group,
  setGroup,
  productType,
  setProductType,
  productClass,
  setProductClass,
  subGroup,
  setSubGroup,
  caseSWeight,
  setCaseSWeight,
  caseSWeightId,
  setCaseSWeightId,
  shippingW,
  setShippingW,
  boxWeight,
  setBoxWeight,
  caseDimH,
  setCaseDimH,
  caseDimW,
  setCaseDimW,
  caseDimL,
  setCaseDimL,
}) => {
  const getUoW = useSelector((state) => state.commonSlices.getUoW)
  const getUoM = useSelector((state) => state.commonSlices.getUoM)
  const groupList = useSelector((state) => state.commonSlices.groupList)
  const subGroupList = useSelector((state) => state.commonSlices.subGroupList)
  const ProductTypeList = useSelector((state) => state.commonSlices.ProductTypeList)
  const productClassList = useSelector((state) => state.commonSlices.productClassList)
  const detailFormData = useSelector((state) => state.pmSlices.FormData)
  const editDetForm = useSelector((state) => state.pmSlices.editDetForm)
  const token = typeof window !== "undefined" ? localStorage.getItem("tokenSession") : null

  const [value, setValue] = useState("")
  let [error, sendRequest] = useApiFetch()
  const dispatch = useDispatch()

  const [labelTexts, setLabelTexts] = useState({
    active: "Active",
    manageStock: "Manage Stock",
    shopSupply: "Shop Supply",
    allowBackOrder: "Allow Back Order",
    clearance: "Clearance",
    restricted: "Restricted",
    type: "Type",
    class: "Class",
    group: "Group",
    subgroup: "SubGroup",
    uom: "UoM",
    convUom: "Conv. UoM",
    convQty: "Conv. Qty",
    itemDimensions: "Item L X W X H",
    boxDimensions: "Box L X W X H",
    itemWeight: "Item Weight",
    shippingWeight: "Shipping Weight",
    boxWeight: "Box Weight",
    caseShippingWeight: "Case Shipping Weight",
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

  const pTypeUrl = `${process.env.NEXT_PUBLIC_REACT_APP_API_BASE_URL}Administration/GetProductTypeList`

  const handleActiveToggle = () => {
    setActive(!active)
  }
  const handleRestrictedToggle = () => {
    setRestricted(!restricted)
  }
  const handleClearanceToggle = () => {
    setClearance(!clearance)
  }
  const handleShopSupplyFlag = () => {
    setShopSupplyFlag(!shopSupplyFlag)
  }
  const handleAllowBackOFlag = () => {
    setAllowBackOFlag(!allowBackOFlag)
  }

  const handleManageStockFlag = () => {
    setManageStockFlag(!manageStockFlag)
  }

  const handleInputChange = (e) => {
    setValue(e.target.value)
  }
  const handleDimensionL = (e) => {
    setDimensionL(e.target.value)
  }
  const handleDimensionLBlur = () => {
    if (dimensionL) {
      const parsedDimL = parseFloat(dimensionL).toFixed(2)
      setDimensionL(parsedDimL)
    }
  }
  const handleDimensionH = (e) => {
    // const dimH = parseFloat(e.target.value).toFixed(2);
    setDimensionH(e.target.value)
  }
  const handleDimensionHBlur = () => {
    if (dimensionH) {
      const parsedDimH = parseFloat(dimensionH).toFixed(2)
      setDimensionH(parsedDimH)
    }
  }
  const handleDimensionW = (e) => {
    // const dimW = parseFloat(e.target.value).toFixed(2);
    setDimensionW(e.target.value)
  }
  const handleDimensionWBlur = () => {
    if (dimensionW) {
      const parsedDimW = parseFloat(dimensionW).toFixed(2)
      setDimensionW(parsedDimW)
    }
  }

  const handleSelectUoW = (e) => {
    setUoW(e.target.value)
  }

  const handleSelectSWUoW = (e) => {
    setUoWSW(e.target.value)
  }
  const handleSelectCaseSWeightId = (e) => {
    setCaseSWeightId(e.target.value)
  }
  const handleSelectCaseSWeight = (e) => {
    const value = Number(e.target.value)
    setCaseSWeight(value)
  }

  const handleSelectBWUoW = (e) => {
    setUoWBW(e.target.value)
  }

  const handleSelectUoM = (e) => {
    setUoM(e.target.value)
  }

  const handleConUoM = (e) => {
    setConUom(e.target.value)
  }

  const handleWeight = (e) => {
    setWeight(e.target.value)
  }

  const handleSelectGroupList = (e) => {
    setGroup(e.target.value)
  }
  const handleSelectProductType = (e) => {
    setProductType(e.target.value)
  }

  const handleSelectProductClass = (e) => {
    setProductClass(e.target.value)
  }

  const handleSelectSubGroup = (e) => {
    setSubGroup(e.target.value)
  }

  //Arrays
  const options = [
    { value: "option1", label: "Option 1" },
    { value: "option2", label: "Option 2" },
    { value: "option3", label: "Option 3" },
  ]
  const geyUowSW = [{ label: "Kg" }, { label: "lb" }]

  return (
    <div className="h-full w-full rounded-[6px] border border-customgreen bg-[#E1EFF2] px-10 py-10 tablet:w-full">
      <div className="mb-[12px] grid grid-cols-[150px_auto] items-center">
        <div></div>
        <div className="flex flex-wrap items-center justify-between">
          <div className="grid grid-cols-[130px_auto]">
            {/* <label className="p-[8px] text-[14px] font-[500]" htmlFor="code">
              Active
            </label> */}
            <EditableLabel
              value={labelTexts.active}
              onChange={(newText) => setLabelTexts({ ...labelTexts, active: newText })}
              showAsterisk={false}
            />
            <ToggleSwitch id="active" name="ACTIVE_FLAG" checked={active} onChange={handleActiveToggle} />
          </div>
          <div className="grid grid-cols-[130px_auto]">
            {/* <label className="w-[150px] p-[8px] text-[14px] font-[500]" htmlFor="code">
              Manage Stock
            </label> */}
            <EditableLabel
              value={labelTexts.manageStock}
              onChange={(newText) => setLabelTexts({ ...labelTexts, manageStock: newText })}
              showAsterisk={false}
            />
            <ToggleSwitch
              id="manage-stock"
              name="STOCK_ITEM_FLAG"
              checked={manageStockFlag}
              onChange={handleManageStockFlag}
            />
          </div>
          <div className="grid grid-cols-[130px_auto]">
            {/* <label className="w-[150px] p-[8px] text-[14px] font-[500]" htmlFor="code">
              Shop Supply
            </label> */}
            <EditableLabel
              value={labelTexts.shopSupply}
              onChange={(newText) => setLabelTexts({ ...labelTexts, shopSupply: newText })}
              showAsterisk={false}
            />
            <ToggleSwitch
              id="shop-supply"
              name="SHOSUP_FLAG"
              checked={shopSupplyFlag}
              onChange={handleShopSupplyFlag}
            />
          </div>
        </div>
      </div>
      <div className="mb-[12px] grid grid-cols-[150px_auto] items-center">
        <div></div>
        <div className="flex flex-wrap items-center justify-between">
          <div className="grid grid-cols-[130px_auto]">
            {/* <label className="p-[8px] text-[14px] font-[500]" htmlFor="code">
              Allow Back Order
            </label> */}
            <EditableLabel
              value={labelTexts.allowBackOrder}
              onChange={(newText) => setLabelTexts({ ...labelTexts, allowBackOrder: newText })}
              showAsterisk={false}
            />
            <ToggleSwitch id="order" />
          </div>
          <div className="grid grid-cols-[130px_auto]">
            {/* <label className="w-[150px] p-[8px] text-[14px] font-[500]" htmlFor="code">
              Clearance
            </label> */}
            <EditableLabel
              value={labelTexts.clearance}
              onChange={(newText) => setLabelTexts({ ...labelTexts, clearance: newText })}
              showAsterisk={false}
            />
            <ToggleSwitch
              id="clearance"
              name="CLEARANCE_ITEM_FLAG"
              checked={clearance}
              onChange={handleClearanceToggle}
            />
          </div>
          <div className="grid grid-cols-[130px_auto]">
            {/* <label className="w-[150px] p-[8px] text-[14px] font-[500]" htmlFor="code">
              Restricted
            </label> */}
            <EditableLabel
              value={labelTexts.restricted}
              onChange={(newText) => setLabelTexts({ ...labelTexts, restricted: newText })}
              showAsterisk={false}
            />
            <ToggleSwitch
              id="restricted"
              name="RESTRICTED_ITEM_FLAG"
              checked={restricted}
              onChange={handleRestrictedToggle}
            />
          </div>
        </div>
      </div>
      <div className="mb-[12px] mt-[80px] grid grid-cols-[50%_50%] gap-4">
        <div className="relative grid grid-cols-[150px_auto]">
          {/* <label className="p-[8px] font-[500] text-[14px]" htmlFor="code">
            Type
          </label> */}
          <EditableLabel
            value={labelTexts.type}
            onChange={(newText) => setLabelTexts({ ...labelTexts, type: newText })}
            className="p-[8px] text-[14px] font-[500]"
          />
          <UseSelect
            options={ProductTypeList}
            optionKeyId="PROD_TYPE_ID"
            optionKeyValue="CODE"
            value={productType}
            placeholder={"Select Type"}
            onChange={handleSelectProductType}
          />
        </div>
        <div className="relative grid grid-cols-[150px_auto]">
          {/* <label className="p-[8px] text-[14px] font-[500]" htmlFor="code">
            Class
          </label> */}
          <EditableLabel
            value={labelTexts.class}
            onChange={(newText) => setLabelTexts({ ...labelTexts, class: newText })}
            showAsterisk={false}
          />
          <UseSelect
            options={productClassList}
            optionKeyId="PROD_CLASS_ID"
            optionKeyValue="CODE"
            value={productClass}
            placeholder={"Select Class"}
            onChange={handleSelectProductClass}
          />
        </div>
      </div>
      <div className="mb-[12px] grid grid-cols-[50%_50%] gap-[16px]">
        <div className="relative grid grid-cols-[150px_auto]">
          {/* <label className="p-[8px] text-[14px] font-[500]" htmlFor="code">
            Group
          </label> */}
          <EditableLabel
            value={labelTexts.group}
            onChange={(newText) => setLabelTexts({ ...labelTexts, group: newText })}
            showAsterisk={false}
          />
          <UseSelect
            options={groupList}
            optionKeyId="PARGRO_ID"
            optionKeyValue="NAME"
            placeholder={"Select Group"}
            value={group}
            onChange={handleSelectGroupList}
          />
        </div>
        <div className="relative grid grid-cols-[150px_auto]">
          {/* <label className="py-2 text-[14px] font-[500]" htmlFor="code">
            SubGroup
          </label> */}
          <EditableLabel
            value={labelTexts.subgroup}
            onChange={(newText) => setLabelTexts({ ...labelTexts, subgroup: newText })}
            showAsterisk={false}
          />
          <UseSelect
            options={subGroupList}
            optionKeyId="PARSUBGRO_ID"
            optionKeyValue="PRODUCT_SUB_GROUP_NAME"
            placeholder={"Select Sub Group"}
            value={subGroup}
            onChange={handleSelectSubGroup}
          />
        </div>
      </div>
      <div className="mb-[12px] grid grid-cols-[50%_50%] gap-4">
        <div className="relative grid grid-cols-[150px_auto]">
          {/* <label className="p-[8px] text-[14px] font-[500]" htmlFor="code">
            UoM
          </label> */}
          <EditableLabel
            value={labelTexts.uom}
            onChange={(newText) => setLabelTexts({ ...labelTexts, uom: newText })}
            showAsterisk={false}
          />
          <UseSelect
            options={getUoM}
            optionKeyId="UOM_ID"
            optionKeyValue="CODE"
            value={uom}
            onChange={handleSelectUoM}
            placeholder="UOM"
          />
        </div>
        <div className="relative grid grid-cols-[150px_auto]">
          {/* <label className="p-[8px] text-[14px] font-[500]" htmlFor="code">
            Conv. UoM
          </label> */}
          <EditableLabel
            value={labelTexts.convUom}
            onChange={(newText) => setLabelTexts({ ...labelTexts, convUom: newText })}
            showAsterisk={false}
          />
          <UseInput
            type="number"
            placeholder="Conv UoM"
            fieldname="DimensionL"
            value={editDetForm?.CONVERSION_INTO_STOCKING_UOM || conUom}
            onChange={handleConUoM}
            // onBlur={handleDimensionLBlur}
          />
        </div>
      </div>
      <div className="mb-[12px] grid grid-cols-[50%_50%] gap-4">
        <div className="relative grid grid-cols-[150px_auto]">
          {/* <label className="p-[8px] text-[14px] font-[500]" htmlFor="code">
            Conv. Qty
          </label> */}
          <EditableLabel
            value={labelTexts.convQty}
            onChange={(newText) => setLabelTexts({ ...labelTexts, convQty: newText })}
            showAsterisk={false}
          />
          <UseInput
            type="number"
            placeholder="Conv. Qty"
            id=""
            // value={editDetForm?.QTY_AVAILABLE}
            // onChange={handleDimensionH}
            // onBlur={handleDimensionHBlur}
            disabled={true}
          />
        </div>
        <div className="relative grid grid-cols-[150px_auto]">
          <label className="p-[8px] text-[14px] font-[500]" htmlFor="code"></label>
          {/* <EditableLabel
              value={""}
              onChange={(newText) => setLabelTexts({ ...labelTexts, "": newText })}
              showAsterisk={false}
            /> */}
          <UseInput
            type="number"
            placeholder=""
            id=""
            // value={editDetForm?.OH_QUANTITY || oHQty}
            // onChange={handleDimensionH}
            // onBlur={handleDimensionHBlur}
            disabled={true}
          />
        </div>
      </div>
      <div className="mb-[12px] grid grid-cols-[101%] gap-4">
        <div className="relative grid grid-cols-[150px_auto]">
          {/* <label className="p-[8px] text-[14px] font-[500]" htmlFor="code">
            Item L X W X H
          </label> */}
          <EditableLabel
            value={labelTexts.itemDimensions}
            onChange={(newText) => setLabelTexts({ ...labelTexts, itemDimensions: newText })}
            showAsterisk={false}
          />
          <div className="relative grid grid-cols-[50%_50%] gap-2 text-[14px]">
            <div className="grid grid-cols-[auto_auto_auto_auto] gap-4">
              <UseInput
                type="number"
                placeholder="Length"
                id=""
                // value={dimensionL}
                fieldname="DimensionL"
                value={editDetForm?.DimensionL || dimensionL}
                onChange={handleDimensionL}
                onBlur={handleDimensionLBlur}
              />
              <UseInput
                type="number"
                placeholder="Width"
                fieldname="DimensionW"
                id=""
                value={editDetForm?.DimensionW || dimensionW}
                onChange={handleDimensionW}
                onBlur={handleDimensionWBlur}
              />
              <UseInput
                type="number"
                placeholder="Height"
                fieldname="DimensionH"
                id=""
                value={editDetForm?.DimensionH || dimensionH}
                onChange={handleDimensionH}
                onBlur={handleDimensionHBlur}
              />
            </div>
            <UseSelect
              options={getUoW}
              optionKeyId="UOW_ID"
              optionKeyValue="CODE"
              // value={uow}
              // onChange={handleSelectUoW}
              placeholder="Please Select"
            />
          </div>
        </div>
      </div>

      <div className="mb-[12px] grid grid-cols-[101%] gap-4">
        <div className="relative grid grid-cols-[150px_auto]">
          {/* <label className="p-[8px] text-[14px] font-[500]" htmlFor="code">
            Box L X W X H
          </label> */}
          <EditableLabel
            value={labelTexts.boxDimensions}
            onChange={(newText) => setLabelTexts({ ...labelTexts, boxDimensions: newText })}
            showAsterisk={false}
          />
          <div className="relative grid grid-cols-[50%_50%] gap-2 text-[14px]">
            <div className="grid grid-cols-[auto_auto_auto_auto] gap-4">
              <UseInput
                type="number"
                placeholder="Length"
                id=""
                value={caseDimL}
                onChange={(e) => {
                  setCaseDimL(e.target.value)
                }}
              />
              <UseInput
                type="number"
                placeholder="Width"
                id=""
                value={caseDimW}
                onChange={(e) => {
                  setCaseDimW(e.target.value)
                }}
              />
              <UseInput
                type="number"
                placeholder="Height"
                id=""
                value={caseDimH}
                onChange={(e) => {
                  setCaseDimH(e.target.value)
                }}
              />
            </div>
            <UseSelect id="mySelect" options={options} placeholder={"Please Select"} />
          </div>
        </div>
      </div>
      <div className="mb-[12px] grid grid-cols-[50%_50%] gap-4">
        <div className="relative grid grid-cols-[150px_auto]">
          {/* <label className="p-[8px] text-[14px] font-[500]" htmlFor="code">
            Item Weight
          </label> */}
          <EditableLabel
            value={labelTexts.itemWeight}
            onChange={(newText) => setLabelTexts({ ...labelTexts, itemWeight: newText })}
            showAsterisk={false}
          />
          <div className="relative grid grid-cols-[37%_auto] gap-4 text-[14px]">
            <UseInput
              type="number"
              placeholder="Weight"
              id=""
              fieldname="Weight"
              value={editDetForm?.Weight || weight}
              onChange={handleWeight}
            />
            <UseSelect
              options={getUoW}
              optionKeyId="UOW_ID"
              optionKeyValue="CODE"
              value={uow}
              onChange={handleSelectUoW}
              placeholder="UOW"
            />
          </div>
        </div>
        <div className="relative grid grid-cols-[150px_auto]">
          {/* <label className="p-[8px] text-[14px] font-[500]" htmlFor="code">
            Shipping Weight
          </label> */}
          <EditableLabel
            value={labelTexts.shippingWeight}
            onChange={(newText) => setLabelTexts({ ...labelTexts, shippingW: newText })}
            showAsterisk={false}
          />
          <div className="relative grid grid-cols-[37%_auto] gap-4 text-[14px]">
            <UseInput
              type="number"
              placeholder="Ship Weight"
              id=""
              value={shippingW}
              onChange={(e) => setShippingW(e.target.value)}
            />
            <UseSelect
              options={geyUowSW}
              optionKeyId="label"
              optionKeyValue="label"
              value={uowSW}
              onChange={(e) => {
                setUoWSW(e.target.value)
              }}
              placeholder="UOW"
            />
          </div>
        </div>
      </div>
      <div className="mb-[12px] grid grid-cols-[50%_50%] gap-4">
        <div className="relative grid grid-cols-[150px_auto]">
          {/* <label className="p-[8px] text-[14px] font-[500]" htmlFor="code">
            Box Weight
          </label> */}
          <EditableLabel
            value={labelTexts.boxWeight}
            onChange={(newText) => setLabelTexts({ ...labelTexts, boxWeight: newText })}
            showAsterisk={false}
          />
          <div className="relative grid grid-cols-[37%_auto] gap-4 text-[14px]">
            <UseInput
              type="number"
              placeholder="Lenght"
              id=""
              value={boxWeight}
              onChange={(e) => {
                setBoxWeight(e.target.value)
              }}
            />
            <UseSelect
              options={getUoW}
              optionKeyId="UOW_ID"
              optionKeyValue="CODE"
              value={uowBW}
              onChange={handleSelectBWUoW}
              placeholder=".."
            />
          </div>
        </div>
        <div className="relative grid grid-cols-[150px_auto]">
          {/* <label className="p-[8px] text-[14px] font-[500]" htmlFor="code">
            Shipping Weight
          </label> */}
          <EditableLabel
            value={labelTexts.shippingWeight}
            onChange={(newText) => setLabelTexts({ ...labelTexts, shippingWeight: newText })}
            showAsterisk={false}
          />
          <div className="relative grid grid-cols-[37%_auto] gap-4 text-[14px]">
            <UseInput type="number" placeholder="Weight" value={caseSWeight} onChange={handleSelectCaseSWeight} />
            <UseSelect
              options={getUoW}
              optionKeyId="UOW_ID"
              optionKeyValue="CODE"
              value={caseSWeightId}
              onChange={handleSelectCaseSWeightId}
              placeholder=".."
            />
          </div>
        </div>
      </div>
    </div>
  )
}

export default PMDetailRight
