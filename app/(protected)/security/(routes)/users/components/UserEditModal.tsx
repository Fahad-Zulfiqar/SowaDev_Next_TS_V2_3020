import React, { useState } from "react";
import { openForm } from "../_redux/securityUserSlice";
import { useDispatch } from "react-redux";
// import { stockOrderForm } from "../../redux/stockSlice";
import { GrExpand } from "react-icons/gr";
// import useApiFetch from "../../../../../../../customHook/useApiFetch";
import Modal from "../../../../../../components/misc/pureComponents/modal/Modal";
// import { StockOrderFormModalProps, EditScreenSessionResponse } from "../../../../../../types/stock/StockState";

// Define types for the `index` prop and response data

const StockOrderFormModal: React.FC<any> = ({ index }) => {

    const dispatch = useDispatch();
    // let [error, sendRequest] = useApiFetch();

    const [eMessage, setEMessage] = useState("");
    const [isEMessage, setIsErrorMessage] = useState(false);

    const postEditScreenSessions = `${process.env.NEXT_PUBLIC_REACT_APP_API_BASE_URL}Inventory/PostEditScreenSessions`;
    const getEditScreenSessions = `${process.env.NEXT_PUBLIC_REACT_APP_API_BASE_URL}Inventory/GetEditScreenSessions`;

    // const postSessionRes = (data: EditScreenSessionResponse) => {
    //     dispatch(setSessionId(data.Result));
    // };
   




    //   const getSessionRes = (data:EditScreenSessionResponse) => {
    //     if (data.Result.length === 0) {
    //       sendRequest(
    //         postEditScreenSessions,
    //         "POST",
    //         sessionPayload,
    //         postSessionRes,
    //         accessToken
    //       );
    //     } else {
    //       setEMessage(
    //         `Order # ${data.Result[0].SOURCE_NO}, session in use by admin.`
    //       );
    //       setIsErrorMessage(true);
    //     }
    //   };

    const handleOpenModal = () => {

        dispatch(openForm(index));
        // sendRequest(
        //   getEditScreenSessions,
        //   "POST",
        //   getOpenSession,
        //   getSessionRes,
        //   accessToken
        // );
    };


    return (
        <div className="ml-2">
            <div
                onClick={handleOpenModal}
                className=" hidden items-center mr-2  group-hover:flex cursor-pointer "
            >
                <GrExpand className="mr-2" />
                Open
            </div>
            {isEMessage && (
                <Modal setIsErrorMessage={setIsErrorMessage} eMessage={eMessage} />
            )}
        </div>
    );
};

export default StockOrderFormModal;
