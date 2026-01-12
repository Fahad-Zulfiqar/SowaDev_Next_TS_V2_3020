import React from "react";
import GridTable from "../../../../../../../../components/misc/pureComponents/GridTable/GridTable";
import { useDispatch, useSelector } from "react-redux";
import { useState, useEffect } from "react";
import { closeModal } from "../../../_redux/chartSlice";
import useKeyPress from "../../../../../../../../customHook/useKeyPress";
import { Inventory, ItemMaster } from "../../../../../../../../components/misc/pureComponents/constants/apiConstant";
import Loading from "../../../../../../../../components/misc/loader/loading";
import { RootState } from "../../../../../../../../redux/store";
import useApiFetch from "../../../../../../../../customHook/useApiFetch";



interface BudgetItem {
  month: string;
  purposed: number;
  current: number;
  actual: number;
}

interface TableHead {
  title: string;
  slector: string;
  Wid?: number;
  wid?: number;
}

interface CheckedItem {
  rowI: number;
  rowData: any;
}

interface Payload {
  data: {
    BUDGET_ID: string;
    GLACC_ID: string;
    PROPOSED_BUDGET: string;
    CURRENT_BUDGET: string;
    USED_ID: null;
    CUR_ID: string;
    APPROVAL_FLAGE: string;
    DISTRIBUTE_MONTHLY_EQUAL: string;
    DESCRIPTION: string;
    ACTIVE_FLAG: string;
  };
  action: string;
  method: string;
  username: string;
  type: string;
  tid: string;
}

interface APIData {
  PromotionApiData: Array<{
    api: string;
    payload: Payload;
    func: (data: any) => void;
    token: string;
    title: string;
  }>;
}


  interface BudgetRowItem {
    month: string;
    purposed: number;
    current: number;
    actual: number;
  }

  interface BudgetData {
  // define the actual properties of your row data
  month: string;
  purposed: number;
  current: number;
  actual: number;
}

interface APIResponse {
  Result: BudgetData[];
}

const  ChartBudget:React.FC = () => {
  // const [name, setName] = useState([]);

  const [checkedAll, setCheckedAll] = useState<boolean>(false);
  const [checkedItems, setCheckedItems] = useState<CheckedItem[]>([]);
  const [colaps, setColaps] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(true);
  const dispatch = useDispatch();
  const [aPIProp, setAPIProp] = useState<APIData>({ PromotionApiData: [] });
  let [error, sendRequest] = useApiFetch();



  const chartAcountOverride = useSelector(
    (state:RootState) => state.ChartSlice.chartAcountOverride
  );
  const token = typeof window !== "undefined" ? localStorage.getItem("tokenSession") : null
  const accountIDss = useSelector((state:RootState) => state.ChartSlice.accountIDss);
  const names = useSelector((state:RootState) => state.ChartSlice.names);
  const purposedBudget = useSelector(
    (state:RootState) => state.ChartSlice.purposedBudget
  );
  const currentBudget = useSelector((state:RootState) => state.ChartSlice.currentBudget);
  const divisiblepurposed = (purposedBudget??0) / 12;
  const divisibleCurrent = (currentBudget??0) / 12;
  const remaining = (purposedBudget??0) - (currentBudget??0);
  let divisibleRemaining = remaining / 12;
  let EqaulyRemaining = divisibleRemaining + divisiblepurposed;

  const [isChecked, setIsChecked] = useState<Boolean>(false);
  const [row, setRow] = useState<BudgetRowItem[]>([]);



  const handleChangeCheckbox = () => {
    // Toggle the checkbox state
    setIsChecked(!isChecked);
  };

  const chartBudgetList = useSelector(
    (state:RootState) => state.ChartSlice.chartBudgetList
  );
  useEffect(() => {
    setLoading(false);
  }, [chartBudgetList]);



  const [head, setHead] = useState<TableHead[]>([
    { title: "", slector: "", Wid: 0 },

    {
      title: "Period",
      slector: "month",
      wid: 150,
      // customComp:
    },
    {
      title: "Proposed",
      slector: "purposed",
      // customComp: EditCode,
      Wid: 120,
    },
    {
      title: "Curent",
      slector: "current",
      // customComp: EditCode,
      Wid: 120,
    },
    {
      title: "Actual",
      slector: "current",
      // customComp: EditCode,
      Wid: 120,
    },
  ]);

  const colapsfunc = () => {
    setColaps(!colaps);
  };

  const checked = (rowI: number, rowData: any): boolean => {
    return checkedItems.some(
      (item) => item.rowI === rowI && item.rowData === rowData
    );
  };

  // interface BudgetData {
  //   // define the actual properties of your row data
  //   month: string;
  //   purposed: number;
  //   current: number;
  //   actual: number;
  // }
  
  // interface APIResponse {
  //   Result: BudgetData[];
  // }
  const handleCheckboxChange = (rowI: number, rowData: any, data: any) => {

    if (rowData == "all" && !checkedAll) {
      setCheckedAll(true);
      const data = row.map((SData, i) => {
        return { rowI: i, rowData: SData }; 
      });
      setCheckedItems(data);
    } else if (rowData == "all" && checkedAll) {
      setCheckedAll(false);
      setCheckedItems([]);
    } else {
      if (checked(rowI, rowData)) {
        setCheckedItems(
          checkedItems.filter(
            (item) => item.rowI !== rowI || item.rowData !== rowData
          )
        );
      } else {
        setCheckedItems([...checkedItems, { rowI, rowData }]);
      }
    }
  };
  const onKeyPress = (event:KeyboardEvent) => {
    if (event.key == "x") {
      event.preventDefault();
      dispatch(closeModal(false));
    }
  };
  interface ItemData {
    ACTIVE_FLAG:string 

  }
  const handleGetPartDetList = (data:any) => {
    // setData(data.Result || data.Results);
    const dataToUse = data?.Result || data?.Results;
    const dataInActive = dataToUse?.filter((item:ItemData) => {
      return item.ACTIVE_FLAG === "N";
    });

    const dataActive = dataToUse.filter((item:ItemData) => {
      return item.ACTIVE_FLAG == "Y";
    });

    // setActiveData(dataActive);
    // setInactiveData(dataInActive);
  };
  useKeyPress(["x"], onKeyPress);
  //Payloads
  const payload:Payload = {
    data: {
      BUDGET_ID: "",
      GLACC_ID: "1252088",
      PROPOSED_BUDGET: "148700",
      CURRENT_BUDGET: "1200",
      USED_ID: null,
      CUR_ID: "120187391",
      APPROVAL_FLAGE: "N",
      DISTRIBUTE_MONTHLY_EQUAL: "N",
      DESCRIPTION: "DESC12345",
      ACTIVE_FLAG: "Y",
    },
    action: "InventoryWeb",
    method: "PostGlBudget",
    username: "admin",
    type: "rpc",
    tid: "144",
  };

  const handleGetBudgetData = () => {

  }

  useEffect(() => {
     sendRequest(ItemMaster.GetGlAccounts, "POST", payload, handleGetBudgetData, token)
  })

 
  return (
    <div className="  h-[98%] mt-[4px] gap-2 flex rounded-lg">
      <div
        className=" flex flex-col relative border lgdesktop:w-[100%] desktop:w-[100%] laptop:w-[100%] tablet:w-[100%]
          rounded-md bg-white  "
      >
        {" "}
        <div className="flex flex-row justify-evenly text-gray-500">
          <div className="flex flex-col gap-y-5 m-10">
            <div className="flex flex-row gap-14 mx-10 justify-between">
              <p className="font-semibold">GL Account</p>
              <p>{accountIDss}</p>
            </div>
            <div className="flex flex-row gap-14 mx-10 justify-between">
              <p className="font-semibold">Name</p>
              <p>{names}</p>
            </div>
            <div className="flex flex-row gap-14 mx-10 justify-between">
              <p className="font-semibold">Proposed Budget</p>
              <p>{purposedBudget}</p>
            </div>
          </div>

          <div className="flex flex-col gap-y-5 m-10">
            <div className="flex flex-row gap-14 mx-10 justify-between">
              <p className="font-semibold">Current Budget</p>
              <p>{currentBudget}</p>
            </div>
            <div className="flex flex-row gap-14 mx-10 justify-between">
              <p className="font-semibold">Actual</p>
              <p>{currentBudget}</p>
            </div>
            <div className="flex flex-row gap-14 mx-10 justify-between">
              <p className="font-semibold">Remaining</p>
              <p>{remaining}</p>
            </div>
          </div>
        </div>
        <div className="py-1 w-full bg-gray-100"></div>
        <div className=" flex justify-between items-center mx-10">
          <h2 className="font-bold text-[19px] my-[10px]">Budget</h2>
          <div>
            <input
              type="checkbox"
              checked={false}
              onChange={handleChangeCheckbox}
              className="text-[20px] w-[25px]"
            />
            Distribute Remaining ammount equaly
          </div>
        </div>
        <GridTable
          head={head}
          row={row}
          // setRow{setRow},
          setHead={setHead}
          // GridTitle="Customer Part"s
          GridColor="#4ade80"
          GridColaps={false}
          colaps={colaps}
          setColaps={setColaps}
          colapsfunc={colapsfunc}
          addButton={true}
          // GriddFooterAdd={AddCustomer}
          isChecked={checked}
          checkBoxShow={false}
          moreOptShow={false}
          // MoreOption={CustMoreOption}
          // MoreOpt={CustMoreOption}
          handleCheckboxChange={handleCheckboxChange}
          setSubHead=''
          GridTitle =''
          GriddFooterAdd =''
          SubGriddFooterAdd=''
          selectedRow=''
          MoreOpt=''
          MoreOption =''
          subHead=''
        />
        {/* {isEMessage && (
          <Modal setIsErrorMessage={setIsErrorMessage} eMessage={eMessage} />
        )} */}
      </div>
    </div>
  );
}

export default ChartBudget