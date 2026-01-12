import React, { useEffect, useState, ChangeEvent } from "react";
import { useDispatch } from "react-redux";
import useApiFetch from "../../../../../../../customHook/useApiFetch";
import { Inventory } from "../../../../../../../components/misc/pureComponents/constants/apiConstant";
import { setRefreshing } from "../../_redux/GLGroupSlice";
// import { GlRowData } from "../../../../../../../types/finance/glGroupTypes";

interface Props {
  data: any; 
  // rowData: GlRowData;
  rowData: any;
}

const EditGroupCatagory: React.FC<Props> = ({ data, rowData }) => {
  const [desc, setDesc] = useState<string>("");
  const dispatch = useDispatch();
  const [error, sendRequest] = useApiFetch();

  const token =
    typeof localStorage !== "undefined"
      ? localStorage.getItem("tokenSession")
      : null;

  const payload = {
    data: {
      GLACCGRO_ID: rowData?.GLACCGRO_ID,
      GROUP_TYPE: rowData?.GROUP_TYPE,
      DESCRIPTION: desc,
      CODE: rowData?.CODE,
      ACTIVE_FLAG: rowData?.ACTIVE_FLAG,
      USE_ID: rowData?.USE_ID,
    },
    action: "InventoryWeb",
    method: "PostGlAccountGroup",
    username: "SALES",
    type: "rpc",
    tid: "144",
  };

  const handlePostPartCat = (response: { CODE: string }) => {
    if (response.CODE === "SUCCESS") {
      dispatch(setRefreshing());
    }
  };

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    setDesc(e.target.value);
  };

  const onBlurHandler = () => {
    sendRequest(
      Inventory.PostGlAccountGroup,
      "POST",
      payload,
      handlePostPartCat,
      token
    );
  };

  useEffect(() => {
    setDesc(data);
  }, [data, rowData]);

  return (
    <div className="text-gray-500 text-[14px] flex w-full justify-center items-center">
      <input
        type="text"
        className="w-full text-center h-full group hover:bg-gray-50 hover:shadow-lg"
        value={desc}
        onChange={handleChange}
        onBlur={onBlurHandler}
        disabled={rowData?.ACTIVE_FLAG === "Y" ? false : true}
      />
    </div>
  );
};

export default EditGroupCatagory;
