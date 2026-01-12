import React, { useEffect, useState } from "react";
import UseInput from "../../../../../../../../../components/misc/pureComponents/textinput/InputHook";
import TextArea from "../../../../../../../../../components/misc/pureComponents/textinput/TextArea";
import UseSelect from "../../../../../../../../../components/misc/pureComponents/textinput/UseSelect";
import { useDispatch, useSelector } from "react-redux";
import { ItemMaster } from "../../../../../../../../../components/misc/pureComponents/constants/apiConstant";
import useApiFetch from "../../../../../../../../../customHook/useApiFetch";
import { LeftFormData } from "../../../../redux/pmSlice";

// Define types for form data
interface FormData {
  partNumber: string;
  mfgPartNumber: string;
  name: string;
  description: string;
  warehouseCode: string;
  warehouseName: string;
}

interface WarehouseOption {
  WAREHOUSE: string;
  WAR_ID: string;
}

const PMDetailLeft: React.FC = () => {
  // States
  const [selectedValue, setSelectedValue] = useState<string>("");
  const getWarehouse = useSelector((state: any) => state.commonSlices.getWarehouse); // Adjust this selector to your state
  const dispatch = useDispatch();
  
  const token = typeof window !== "undefined" ? localStorage.getItem("tokenSession") : null;
  
  // Form data state
  const [formData, setFormData] = useState<FormData>({
    partNumber: "",
    mfgPartNumber: "",
    name: "",
    description: "",
    warehouseCode: "",
    warehouseName: "",
  });

  // Call API hook
  let [error, sendRequest] = useApiFetch();

  // Dispatch formData when it changes
  useEffect(() => {
    if (formData) {
      dispatch(LeftFormData(formData));
    }
  }, [formData, dispatch]);

  // Handle input changes
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const UseInput: React.FC<any> = ({ type, value, onChange }) => {
    return <input type={type} value={value} onChange={onChange} />;
  };
  // Handle part number change
  const handlePartChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      partNumber: e.target.value,
    });
    const payloadUniquePart = {
      data: {
        CODE: e.target.value.toString(),
        TYPE: "SKU",
      },
      method: "GetCodeUniqueValidation",
      tid: "144",
      type: "rpc",
      username: "admin",
    };
    sendRequest(
      ItemMaster.GetCodeUniqueValidation,
      "POST",
      payloadUniquePart,
      getPartNumber,
      token
    );
  };

  const getPartNumber = (data: any) => {
    // Dispatch part number or handle response data if necessary
  };

  // Handle other input changes
  const handleMfgPartChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      mfgPartNumber: e.target.value,
    });
  };

  const handleDecription = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      description: e.target.value,
    });
  };

  const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      name: e.target.value,
    });
  };

  const handleSelectWarehouse = (selectedOption: any) => {
    setSelectedValue(selectedOption.WAREHOUSE);
    const warehouseParts = selectedOption.WAREHOUSE.split(" - ");
    const warehouseCode = warehouseParts[0];
    const warehouseName = warehouseParts[1];

    setFormData({
      ...formData,
      warehouseCode: warehouseCode,
      warehouseName: warehouseName,
    });
  };

  // Dropdown options
  const options = [
    { value: "option1", label: "Option 1" },
    { value: "option2", label: "Option 2" },
    { value: "option3", label: "Option 3" },
  ];

  return (
    <div className="w-full h-full mx-auto bg-[#E1EFF2] rounded-[6px] border-customgreen  border py-10 px-20 tablet:w-full">
      <div className="grid grid-cols-[170px_auto] mb-[12px]">
        <label className="p-[8px] font-[500] text-[14px]" htmlFor="code">
          Part#
        </label>
        <UseInput
          type="text"
          value={formData.partNumber}
          onChange={handlePartChange}
        />
      </div>
      <div className="grid grid-cols-[170px_auto] mb-[12px]">
        <label className="p-[8px] font-[500] text-[14px]" htmlFor="code">
          Mfg Part#
        </label>
        <UseInput
          type="text"
          value={formData.mfgPartNumber}
          onChange={handleMfgPartChange}
        />
      </div>
      <div className="grid grid-cols-[170px_auto] mb-[12px]">
        <label className="p-[8px] font-[500] text-[14px]" htmlFor="code">
          Name
        </label>
        <UseInput
          type="text"
          value={formData.name}
          onChange={handleNameChange}
        />
      </div>
      <div className="grid grid-cols-[170px_auto] mb-[12px]">
        <label className="p-[8px] font-[500] text-[14px]" htmlFor="code">
          Short Description
        </label>
        <TextArea
  onChange={handleDecription}
  value={formData.description}
  placeHolder="Enter a description"  
  isDisabled={false}  
  isRequired={true}   
  onBlur={() => {}}  
  fieldname="description" 
  inputClassName="text-area-class"  
/>
      </div>
      <div className="grid grid-cols-[170px_auto] mb-[12px]">
        <label className="p-[8px] font-[500] text-[14px]" htmlFor="code">
          Case UPC
        </label>
        <UseInput
          type="text"
        />
      </div>
      <div className="grid grid-cols-[170px_auto] mb-[12px]">
        <label className="p-[8px] font-[500] text-[14px]" htmlFor="code">
          ESN
        </label>
        <UseInput
          type="text"
        />
      </div>
      <div className="grid grid-cols-[170px_auto] mb-[12px]">
        <label className="p-[8px] font-[500] text-[14px]" htmlFor="code">
          Country Of Origins
        </label>
        <UseSelect
        id="mySelect"
        options={options}
        value={selectedValue}
        optionKeyId="value"
        optionKeyValue="label"
        onChange={handleSelectWarehouse} 
        onBlur={() => {}}
        placeholder="Select a warehouse"
        disabled={false}
        required={true}
      />
          </div>
      <div className="grid grid-cols-[170px_auto] mb-[12px] relative">
        <label className="p-[8px] font-[500] text-[14px]" htmlFor="code">
          Warehouse
        </label>
        <UseSelect
  id="mySelect"
  options={getWarehouse}
  optionKeyId="WAREHOUSE"
  optionKeyValue="WAR_ID"
  value={selectedValue}
  onChange={handleSelectWarehouse}
  onBlur={() => {}} 
  placeholder="Select a warehouse"
  disabled={false} 
  required={true}
/>
      </div>
      <div className="grid grid-cols-[1.3fr_1fr] justify-between">
        <div className="grid grid-cols-[170px_auto]">
          <label className="p-[8px] font-[500] text-[14px]" htmlFor="code">
            OH Qty
          </label>
          <UseInput
            type="text"
            disabled={true}
          />
        </div>
        <div className="grid grid-cols-[90px_auto]">
          <label className="w-[90px] p-[8px] font-[500] text-[14px]" htmlFor="code">
            AV Qty
          </label>
          <UseInput
            type="text"
            disabled={true}
          />
        </div>
      </div>
    </div>
  );
};

export default PMDetailLeft;
