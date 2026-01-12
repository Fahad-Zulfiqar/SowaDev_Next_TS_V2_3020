import React, { useEffect, useState } from "react";
import NewButton from "../../../../../../../components/misc/pureComponents/buttons/NewButton";
import WarehouseDropdown from "../TransferForm/WarehouseDropdown";
import {
  newFormPayload,
  setNewModal,
  newDetailPayload,
  setRefresh,
  updateTCId,
} from "../../redux/TransferSlice";
import useApiFetch from "../../../../../../../customHook/useApiFetch";
import { useDispatch, useSelector } from "react-redux";
import {
  Transfer,
} from "../../../../../../../components/misc/pureComponents/constants/apiConstant";
import Modal from "../../../../../../../components/misc/pureComponents/modal/Modal";

interface ApiResponse {
  Result: string;
}

interface RootState {
  TransferSlice: {
    newDetailPayload: any;
    newFormPayload: any;
    transferDetails: any[];
  }
}

const NewTransferHeader: React.FC = () => {
  const dispatch = useDispatch();
  const [isSend, setIsSend] = useState<boolean>(false);
  const [isSendD, setIsSendD] = useState<boolean>(false);
  const [eMessage, setEMessage] = useState<string>("");
  const [isEMessage, setIsErrorMessage] = useState<boolean>(false);

  const [error, sendRequest] = useApiFetch();

  const DetailPayload = useSelector(
    (state: RootState) => state.TransferSlice.newDetailPayload
  );
  const FormPayload = useSelector(
    (state: RootState) => state.TransferSlice.newFormPayload
  );
  const transferDetails = useSelector(
    (state: RootState) => state.TransferSlice.transferDetails
  );

  const token =
    typeof window !== "undefined" ? localStorage.getItem("tokenSession") : null;

  const getDetail = (data: ApiResponse): void => {
    dispatch(setNewModal(false));
    dispatch(setRefresh(true));
  };

  const getForm = (data: ApiResponse): void => {
    dispatch(updateTCId(data.Result));
    dispatch(newDetailPayload(data.Result)); 
    setIsSendD(true);
  };
  
  useEffect(() => {
    if (isSend === true) {
      sendRequest(
        Transfer.PostInventoryTransfer,
        "POST",
        FormPayload,
        getForm,
        token
      );
    }
  }, [isSend, FormPayload, sendRequest, token]);

  useEffect(() => {
    if (isSendD === true) {
      sendRequest(
        Transfer.PostInventoryTransferDetails,
        "POST",
        DetailPayload,
        getDetail,
        token
      );
    }
  }, [isSendD, DetailPayload, sendRequest, token]);

  const postForm = (): void => {
    dispatch(newFormPayload({}));
    // dispatch(newFormPayload({ someData: 'value' }));
    setIsSend(true);
  };
  
  const onApply = (): void => {
    if (transferDetails?.length !== 0) {
      postForm();
    } else {
      setEMessage("Please Add Product to Apply");
      setIsErrorMessage(true);
    }
  };

  return (
    <div className="flex w-full justify-between px-2 bg-white py-2 mb-2 rounded-t-md">
      <div className="flex items-center">
        <NewButton label="Apply" handleClick={onApply} />
        <div className="border-b border-b-gray-300 border-l-green-400 border-l-4 py-1">
          <WarehouseDropdown disable={false} />
        </div>
      </div>
      {isEMessage && (
        <Modal setIsErrorMessage={setIsErrorMessage} eMessage={eMessage} />
      )}
    </div>
  );
};

export default NewTransferHeader;
