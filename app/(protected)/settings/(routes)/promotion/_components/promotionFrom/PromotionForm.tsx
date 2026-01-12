import React, { useEffect, useState } from "react";
import Modal from "../../../../../../../components/misc/pureComponents/modal/Modal";
import DropdownMenu from "../../../../../../../components/misc/pureComponents/buttons/DropdownMenu";
import PromotionRight from "./Header/PromotionRight";
import PromotionLeft from "./Header/PromotionLeft";
import { IoIosArrowDown, IoIosArrowUp } from "react-icons/io";
import {
  Administration,
  ItemMaster,
} from "../../../../../../../components/misc/pureComponents/constants/apiConstant";
import { useDispatch, useSelector } from "react-redux";
import { closeModal } from "../../_redux/promotionSlice";
import { setDate } from "date-fns";
import useApiFetch from "../../../../../../../customHook/useApiFetch";
import { RootState } from "../../../../../../../redux/store";
const PromotionForm = () => {
  const [isHeader, setIsHeader] = useState<boolean>(true);
  const [eMessage, setEMessage] = useState<string>("");
  const [isEMessage, setIsErrorMessage] = useState<boolean>(false);
  const [isError, setIsError] = useState<boolean>(false);

  const [promoId, setPromoId] = useState<string>("");
  const [promoCode, setPromoCode] = useState<string>("");
  const [sku, setSku] = useState<string>("");
  const [promoName, setPromoName] = useState<string>("");
  const [desc, setDesc] = useState<string>("");
  const [promoPriority, setPromoPriority] = useState<number>(1);
  const [promoType, setPromoType] = useState<string>("");
  const [promoPercent, setPromoPercent] = useState<string>("");
  const [promoAmount, setPromoAmount] = useState<string>("");
  const [active, setActive] = useState<boolean>(true);

  const [custType, setCustType] = useState<string>("prepaid");
  const [allCust, setAllCust] = useState<string>("no");
  const [assignCust, setAssignCust] = useState<string>("");
  const [assignCustName, setAssignCustName] = useState<string>("");
  const [purgroId, setPurgroId] = useState<string>("");
  const [lot, setLot] = useState<string>("");
  const [minQty, setMinQty] = useState<number>(1);
  const [maxQty, setMaxQty] = useState<string>("");
  const [dateTo, setDateTo] = useState<string>("");
  const [dateFrom, setDateFrom] = useState<string>("");




  const promoEditDetForm = useSelector(
    (state: RootState) => state.promotionSlice.promoEditDetForm
  );
  const promoEditDetFormLot = useSelector(
    (state: RootState) => state.promotionSlice.promoEditDetFormLot
  );
  const ALL_MASS_CUSTOMERS_FLAG =
    promoEditDetForm?.ALL_MASS_CUSTOMERS_FLAG === "Y"
      ? "mass"
      : promoEditDetForm?.ALL_MASS_CUSTOMERS_FLAG === "N"
        ? "prepaid"
        : "prepaid";
  const ALL_CUSTOMERS_FLAG =
    promoEditDetForm?.ALL_CUSTOMERS_FLAG === "Y"
      ? "yes"
      : promoEditDetForm?.ALL_CUSTOMERS_FLAG === "N"
        ? "no"
        : "no";
  const ACTIVE =
    promoEditDetForm?.ACTIVE_FLAG === "Y"
      ? true
      : promoEditDetForm?.ACTIVE_FLAG === "N"
        ? false
        : true;
  const Token =
    typeof localStorage !== "undefined"
      ? localStorage.getItem("tokenSession")
      : null;
  const dispatch = useDispatch();
  let [error, sendRequest] = useApiFetch();

  const payload = {
    PROMO_ID: promoId,
    PAR_ID: sku,
    NAME: promoName,
    ACTIVE_FLAG: active ? "Y" : "N",
    CODE: promoCode,
    DESCRIPTION: desc,
    PURGRO_ID: purgroId,
    PROMO_START_DATE: dateFrom,
    PROMO_END_DATE: dateTo,
    MINIMUM_QUANTITY: minQty ? minQty : 1,
    MAXIMUM_QUANTITY: maxQty,
    PROMO_BASED_ON: promoType ? promoType : "PERCENT",
    PROMO_PERCENTAGE: promoPercent,
    PROMO_VALUE: promoAmount,
    PROMO_PRIORITY: promoPriority ? promoPriority : 1,
    PARTIAL_FLAG: "Y",
    MASS_CUSTOMER_FLAG:
      custType === "mass" ? "Y" : custType === "prepaid" ? "N" : null,

    INVPARLOT_ID: lot,
    CUSTOMER_BASED_FLAG:
      allCust === "yes" ? "Y" : allCust === "no" ? "N" : null,
    CUS_ID: assignCust,
    UNLIMITED_TIME_FLAG: "N",
    USE_ID: "2694",
  };
  const payloadPostPromo = {
    data: payload,

    action: "Administration",
    method: "PostPromotions",
    username: "admin",
    type: "rpc",
    tid: "144",
  };
  const handlePostpromo = (data: { CODE: string; }) => {
    if (data?.CODE == "SUCCESS") {
      dispatch(closeModal(true));
    }
  };
  const handleApply = () => {
    if (
      payload?.CODE != "" &&
      payload?.CODE != undefined &&
      payload?.NAME != "" &&
      payload?.NAME != undefined &&
      payload?.PAR_ID != "" &&
      payload?.PAR_ID != undefined
    ) {
      sendRequest(
        Administration.PostPromotions,
        "POST",
        payloadPostPromo,
        handlePostpromo,
        Token
      );
    } else {
      setEMessage("Please Fill all Mandatory(*) Fields");
      setIsErrorMessage(true);
      setIsError(true);
    }
  };

  useEffect(() => {
    if (promoEditDetForm) {
      setPromoId(promoEditDetForm?.PROMO_ID);
      setPromoCode(promoEditDetForm?.PROMO_CODE);
      setPromoName(promoEditDetForm?.NAME);
      setMinQty(promoEditDetForm?.MINIMUM_QUANTITY);
      setMaxQty(promoEditDetForm?.MAXIMUM_QUANTITY);
      setPromoAmount(promoEditDetForm?.PROMO_VALUE);
      setPromoPercent(promoEditDetForm?.PROMO_PERCENTAGE);
      setPromoPriority(promoEditDetForm?.PROMO_PRIORITY);
      if (promoEditDetForm?.ASSIGNED_CUS_IDS) {
        setAssignCust(promoEditDetForm?.ASSIGNED_CUS_IDS);
      }
      setAssignCustName(promoEditDetForm?.ASSIGNED_CUSTOMERS);
      setSku(promoEditDetForm?.PAR_ID);
      setPurgroId(promoEditDetForm?.PURGRO_ID);
      setDesc(promoEditDetForm?.DESCRIPTION);
      
      setDateFrom(promoEditDetForm?.PROMO_START_DATE);
      setDateTo(promoEditDetForm?.PROMO_END_DATE);
      setPromoType(promoEditDetForm?.PROMO_BASED_ON);
      setActive(ACTIVE);
      setCustType(ALL_MASS_CUSTOMERS_FLAG);
      setAllCust(ALL_CUSTOMERS_FLAG);
    }
  }, [promoEditDetForm]);
  console.log('promotion paylaod ==== ', payload)
  return (
    <div className="  h-[98%] mt-[4px] gap-2   flex  rounded-lg">
      <div
        className=" flex flex-col relative  border lgdesktop:w-[100%]   desktop:w-[100%] laptop:w-[100%] tablet:w-[100%]
          rounded-md bg-white  "
      >
        <div className="py-2 ml-[50px]">
          <DropdownMenu label="Apply" handleClick={handleApply} Icon={undefined} setIsOpen={undefined} isOpen={undefined} />
        </div>

        <div className="py-1 w-full bg-gray-100"></div>
        <div className="h-[98%] overflow-x-auto">
          <div>
            <div className="ml-[50px] my-4">
              <button
                className="poppins flex gap-2  text-[16px] text-[#4ade80]  leading-[27px] font-medium items-center"
                onClick={() => setIsHeader(!isHeader)}
              >
                {isHeader ? (
                  <IoIosArrowUp className="text-[15px] text-[#4ade80] leading-[27px] font-medium" />
                ) : (
                  <IoIosArrowDown className="text-[15px] text-[#4ade80] leading-[27px] font-medium" />
                )}
                Info & Condition
              </button>
            </div>
            {isHeader && (
              <div className="ml-10 ">
                <div className="flex  px-4 mr-2 gap-4  ">
                  <div className="w-1/2 ">
                    <PromotionLeft
                      active={active}
                      setActive={setActive}
                      promoCode={promoCode}
                      setPromoCode={setPromoCode}
                      promoName={promoName}
                      setPromoName={setPromoName}
                      desc={desc}
                      setDesc={setDesc}
                      promoPriority={promoPriority}
                      setPromoPriority={setPromoPriority}
                      promoType={promoType}
                      setPromoType={setPromoType}
                      promoPercent={promoPercent}
                      setPromoPercent={setPromoPercent}
                      promoAmount={promoAmount}
                      setPromoAmount={setPromoAmount}
                      sku={sku}
                      setSku={setSku}
                      isError={isError}
                      setIsError={setIsError}
                    />
                  </div>

                  <div className="w-1/2 ">
                    <PromotionRight
                      sku={sku}
                      custType={custType}
                      setCustType={setCustType}
                      allCust={allCust}
                      setAllCust={setAllCust}
                      assignCustName={assignCustName}
                      assignCust={assignCust}
                      setAssignCust={setAssignCust}
                      purgroId={purgroId}
                      setPurgroId={setPurgroId}
                      lot={lot}
                      setLot={setLot}
                      minQty={minQty}
                      setMinQty={setMinQty}
                      maxQty={maxQty}
                      setMaxQty={setMaxQty}
                      dateTo={dateTo}
                      setDateTo={setDateTo}
                      dateFrom={dateFrom}
                      setDateFrom={setDateFrom}
                    />
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
      {isEMessage && (
        <Modal setIsErrorMessage={setIsErrorMessage} eMessage={eMessage} />
      )}
    </div>
  );
};

export default PromotionForm;
