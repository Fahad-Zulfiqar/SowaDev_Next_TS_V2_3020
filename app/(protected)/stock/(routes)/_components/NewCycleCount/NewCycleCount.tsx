import React, { useEffect, useState } from "react";
import GridTable from "../../../../../../components/misc/pureComponents/GridTable/GridTable";
import { GoEye, GoHome } from "react-icons/go";
import { GrDocumentText } from "react-icons/gr";
// import useApiFetch from "../../../../../../../customHook/useApiFetch";
import useApiFetch from "../../../../../../customHook/useApiFetch";
import NewPCHeader from "./NewPCHeader";
import { useDispatch, useSelector } from "react-redux";
import LotNumber from "../CycleCountForm/LotNumber";
// import { setPhysicalCountDetails, updatePCEmpty } from "../../redux/CycleCountSlice";
import  { setPhysicalCountDetails, updatePCEmpty } from "../../redux/CycleCountSlice"
import AddCycleCount from "./AddCycleCount";
import SecLocSelect from "../CycleCountForm/SecLocSelect";
import RowLocSelect from "../CycleCountForm/RowLocSelect";
import BinLocSelect from "../CycleCountForm/BinLocSelect"
import CycleCountQTY from "../CycleCountForm/CycleCountQTY";
import MoreOption from "./MoreOption";

interface NewCycleCountProps {
  nonSPC: boolean; 
}

interface PhysicalCountDetail {
  PART_CODE: string;
}

interface TransferListItem {
  PAR_CODE: string;
}

const NewCycleCount: React.FC<NewCycleCountProps> = ({ nonSPC }) => {
  const [data, setData] = useState<any>();
  const [colaps, setColaps] = useState<boolean>(false);
  const [checkedItems, setCheckedItems] = useState<any[]>([]);
  const [checkedAll, setCheckedAll] = useState<boolean>(false);
  const [activeTab, setActiveTab] = useState<number>(0);
  let [error, sendRequest] = useApiFetch();
  const dispatch = useDispatch();

  const physicalCountDetails = useSelector((state: any) => state.CycleCountSlice.physicalCountDetails);
  const SelectedWarid = useSelector((state: any) => state.CycleCountSlice.SelectedWarid);

  const accessToken: string | null =
    typeof localStorage !== "undefined"
      ? localStorage.getItem("tokenSession")
      : null;

  const initialHead = [
    { title: "", slector: "", Wid: 0 },
    { title: "Sec", slector: "SECTION", customComp: SecLocSelect, Wid: 40 },
    { title: "Row", slector: "ROW_NUMBER", customComp: RowLocSelect, Wid: 40 },
    { title: "Bin", slector: "BIN_NUMBER", customComp: BinLocSelect, Wid: 40 },
    { title: "SKU", slector: "PART_CODE", Wid: 150 },
    { title: "Barcode", slector: "BARCODE_NUMBER", Wid: 150 },
    { title: "Description", slector: "DESCRIPTION", Wid: 250 },
    { title: "LOT", slector: "LOT_NUMBER", customComp: LotNumber, Wid: 120 },
    { title: "OH QTY", slector: "OH_QTY", Wid: 120 },
    {
      title: "Count",
      slector: "COUNT_QTY",
      customComp: CycleCountQTY,
      Wid: 120,
    },
    {
      title: "Adjustment",
      slector: "ADJUSTMENT",
      Wid: 120,
    },
    // { title: "Adjustment", slector: "QTY_ONHAND", Wid: 120 },
  ];

  const [head, setHead] = useState(initialHead);
  const [hideOnhandQty, setHideOnhandQty] = useState<boolean>(false);

  useEffect(() => {
    const updatedHead = initialHead.map((column) => {
      if (column.slector === "OH_QTY") {
        if (hideOnhandQty) {
          return { ...column, hidden: true }; 
        } else {
          return column; 
        }
      }
      return column; 
    });
    setHead(updatedHead);
  }, [hideOnhandQty]);

  const colapsfuncComp = () => {};
  const selectedRow = (index: number, data: any) => {
    // console.log('check slected row Data and index' , index , data);
  };
  const handleCheckboxChange = (rowI: number, rowData: any) => {
    if (rowData == "all" && checkedAll == false) {
      setCheckedAll(true);
      const arr = data?.Result?.map((SData: any, i: number) => {
        let obj = {};
        obj = { rowI: i, rowData: SData };

        return obj;
      });

      setCheckedItems(arr);
    } else if (rowData == "all" && checkedAll == true) {
      setCheckedAll(false);
      setCheckedItems([]);
    } else {
      if (checked(rowI, rowData)) {
        setCheckedItems(
          checkedItems.filter(
            (item) => item.rowI !== rowI && item.rowData !== rowData
          )
        );
      } else {
        // Add the item if it's not checked
        setCheckedItems([...checkedItems, { rowI, rowData }]);
      }
    }
  };
  const checked = (rowI: number, rowData: any) => {
    return checkedItems.some(
      (item) => item.rowI === rowI && item.rowData === rowData
    );
  };
  const handleTabClick = (warid: string, index: number) => {
    setActiveTab(index);
    // setWarId(warid);
    // setIsOpenS(false);
    // setCheckedItems([]);
  };

  const tabs = [
    {
      label: "Overview",
      icon: <GoHome />,
    },
  ];

  const toggleOnhandQtyVisibility = () => {
    setHideOnhandQty(!hideOnhandQty);
    if(hideOnhandQty == true){
      setHideOnhandQty(false);
      const checkCon = {
        oh: "N",
        ee: "N"
      }
      dispatch(updatePCEmpty(checkCon))
    } else {
      setHideOnhandQty(true);
      const checkCon = {
        oh: "Y",
        ee: "Y"
      }
      dispatch(updatePCEmpty(checkCon))
    }
  };

  return (
    <div className="flex h-[80vh] overflow-hidden gap-2">
      <div className="lg:w-9/12 flex flex-col bg-white border border-gray-300 rounded">
        <NewPCHeader />
        <div className=" bg-white pr-2 overflow-scroll h-[74vh]">
        <GridTable
  head={head}
  row={physicalCountDetails}
  // subHead={[]} 
  setHead={setHead}
  setSubHead={() => {}}
  GridTitle="Items"
  GridColor="#4ade80"
  GridColaps={false} 
  colaps={colaps}
  setColaps={setColaps}
  colapsfunc={colapsfuncComp}
  addButton={true}
  GriddFooterAdd={AddCycleCount}
  SubGriddFooterAdd={false} 
  selectedRow={selectedRow}
  isChecked={checked}
  handleCheckboxChange={handleCheckboxChange}
  MoreOpt={MoreOption}
  moreOptShow={true}
  checkBoxShow={false}
  countName="Items" 
  idKey="id" 
  handleSubCheckboxChange={() => {}} 
  isSubChecked={false} 
  // Pagination={false} 
  // tableHRef="" 
  subActiveKey="" 
  subInActiveVal="" 
  subGridOpen={false} 
  subRow={[]} 
  subAddButton={false} 
  setEdite={() => {}} 
  hActive={false} 
  setHActive={() => {}}
  MoreOption={()=>{}}
/>        </div>
      </div>
      <div className="lg:w-1/4 bg-white border border-gray-300 rounded">
        <div className="flex flex-col p-3">
          <div className="flex justify-between items-center">
            <div className="flex">
              <div className="border border-gray-300 rounded-sm flex justify-center items-center px-2 h-8 mr-1">
                <span className="text-[14px] font-normal">Edit</span>
              </div>
              <div className="border border-gray-300 rounded-sm flex justify-center items-center px-2 h-8">
                <GoEye className="mr-2 text-[14px] font-normal" />
                <span className="text-[14px] font-normal">Preview</span>
              </div>
              <GrDocumentText size={32} />
            </div>
          </div>
          <div className="flex gap-1 font-normal mt-4">
            {tabs.map((tab, index) => (
              <React.Fragment key={index}>
                <div
                  className={`${
                    activeTab === index
                      ? "border-b-customblue border-b-[2px] pb-[3px]"
                      : ""
                  }`}
                >
                  <button
                    className={`flex items-center ${
                      activeTab === index
                        ? "text-[14px] relative p-[8px] hover:bg-customLightGray rounded-[4px] text-customblack gap-2 after:content-[''] after:h-[16px] after:border-r-[1px] after:border-solid after:border-[#d0d4e4] after:absolute after:right-[0px]"
                        : "text-[14px] relative p-[8px] hover:bg-customLightGray rounded-[4px] text-customblack gap-2 after:content-[''] after:h-[16px] after:border-r-[1px] after:border-solid after:border-[#d0d4e4] after:absolute after:right-[0px]"
                    }`}
                    onClick={() => handleTabClick(tab.label, index)}
                  >
                    {tab.icon}
                    {tab.label}
                  </button>
                </div>
              </React.Fragment>
            ))}
          </div>
          <div className="w-full border border-gray-300 mt-2" />

          <div className="flex flex-col mt-2">
            <span className="text-customblack text-[14px]">Status</span>
            <div className="bg-[#28b44c] w-full flex items-center justify-center mt-2 rounded-sm text-white py-1">
              New
            </div>
          </div>
          {/* <div className="flex flex-col mt-2">
            <span className="text-customblack text-[14px]">Priority</span>
            <div className="bg-[#ffcc0c] w-full flex items-center justify-center mt-2 rounded-sm text-white py-1 h-7"></div>
          </div> */}
          <div className="flex justify-between">
            <div className="flex flex-col justify-start mt-6">
              <div className="flex items-center">
                <input
                  onClick={toggleOnhandQtyVisibility}
                  id="exclude-blank-checkbox"
                  type="checkbox"
                  value=""
                  className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500"
                />
                <label
                  htmlFor="exclude-blank-checkbox"
                  className="ms-2 text-sm font-medium text-gray-900"
                >
                  Exclude Blank
                </label>
              </div>
              <div className="flex items-center mt-6">
                <input
                  id="blank-physical-checkbox"
                  type="checkbox"
                  value=""
                  className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 "
                />
                <label
                  htmlFor="blank-physical-checkbox"
                  className="ms-2 text-sm font-medium text-gray-900"
                >
                  Blank Physical
                </label>
              </div>
            </div>
            <div className="flex flex-col justify-start mt-6">
              <div className="flex items-center">
                <input
                  id="exclude-empty-rows-checkbox"
                  type="checkbox"
                  value=""
                  className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 "
                />
                <label
                  htmlFor="exclude-empty-rows-checkbox"
                  className="ms-2 text-sm font-medium text-gray-900"
                >
                  Exclude Empty Rows
                </label>
              </div>

              <div className="flex items-center mt-6">
                <input
                  id="include-expired-checkbox"
                  type="checkbox"
                  value=""
                  className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 "
                />
                <label
                  htmlFor="include-expired-checkbox"
                  className="ms-2 text-sm font-medium text-gray-900"
                >
                  Include Expired
                </label>
              </div>
            </div>
          </div>
          <div className="w-full border border-gray-300 mt-6" />
          {/* <div className="mt-6">
            <textarea
              id="message"
              rows="4"
              className="block p-2.5 w-full text-sm text-gray-900 bg-gray-50 rounded-lg border border-gray-300 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
              placeholder="Notes"
              value={CycleCountForm?.NOTES}
              onChange={updateNote}
            />
          </div> */}
          <div className="flex justify-between mt-6">
            <div className="border-b border-gray-300">Completed By</div>
            <div className="border-b border-gray-300">Completed By</div>
          </div>
          <div className="mt-6 flex justify-between">
            <div className="w-1/2">Signature</div>
            <div className="w-1/2">
              <textarea
                id="signature-message"
                rows={2}
                className="block p-2.5 w-full text-sm text-gray-900 bg-gray-50 rounded-lg border border-gray-300 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NewCycleCount;
