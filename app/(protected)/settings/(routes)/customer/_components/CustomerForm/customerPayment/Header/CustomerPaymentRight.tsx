import React, { ChangeEvent } from "react";
import UseInput from "../../../../../../../../../components/misc/pureComponents/textinput/InputHook";

interface CustomerPaymentRightProps {
  paymentType: string;
  transitID: string;
  setTransitID: (value: string) => void;
  accountNum: string;
  setAccountNum: (value: string) => void;
  bankID: string;
  setBankID: (value: string) => void;
  accountTitle: string;
  setAccountTitle: (value: string) => void;
  name: string;
  setName: (value: string) => void;
  CC: string;
  setCC: (value: string) => void;
  expiry: string;
  setExpiry: (value: string) => void;
  CVV: string;
  setCVV: (value: string) => void;
}

const CustomerPaymentRight: React.FC<CustomerPaymentRightProps> = ({
  paymentType,
  transitID,
  setTransitID,
  accountNum,
  setAccountNum,
  bankID,
  setBankID,
  accountTitle,
  setAccountTitle,
  name,
  setName,
  CC,
  setCC,
  expiry,
  setExpiry,
  CVV,
  setCVV,
}) => {
  const handleTransitID = (e: ChangeEvent<HTMLInputElement>) => {
    let val = e.target.value.replace(/\D/g, "").slice(0, 5);
    setTransitID(val);
  };

  const handleBankID = (e: ChangeEvent<HTMLInputElement>) => {
    let val = e.target.value.replace(/\D/g, "").slice(0, 3);
    setBankID(val);
  };

  const handleAccountNum = (e: ChangeEvent<HTMLInputElement>) => {
    let val = e.target.value.replace(/\D/g, "").slice(0, 12);
    setAccountNum(val);
  };

  const handleCC = (e: ChangeEvent<HTMLInputElement>) => {
    let digits = e.target.value.replace(/\D/g, "").slice(0, 16);
    const formatted = digits.replace(/(.{4})/g, "$1-").replace(/-$/, "");
    setCC(formatted);
  };

  const handleExpiry = (e: ChangeEvent<HTMLInputElement>) => {
    let val = e.target.value.replace(/\D/g, "").slice(0, 4);
    const formatted = val.length > 2 ? `${val.slice(0, 2)}/${val.slice(2)}` : val;
    setExpiry(formatted);
  };

  const handleCVV = (e: ChangeEvent<HTMLInputElement>) => {
    setCVV(e.target.value.replace(/\D/g, "").slice(0, 3));
  };

  const handleAccountTitle = (e: ChangeEvent<HTMLInputElement>) => {
    setAccountTitle(e.target.value);
  };

  const handleName = (e: ChangeEvent<HTMLInputElement>) => {
    setName(e.target.value);
  };

  return (
    <div className="w-full h-full mx-auto bg-[#E1EFF2] rounded-[6px] border-customgreen border py-10 px-20 tablet:w-full">
      {paymentType === "CREDIT_CARD" ? (
        <>
          <FormRow label="Name">
            <UseInput
              type="text"
              isRequired
              value={name}
              onChange={handleName as unknown as () => void}
              placeholder="Name" id={undefined} onClick={undefined} disabled={undefined} onBlur={undefined} name={undefined} inputClassName={undefined} checked={undefined} step={undefined}            />
          </FormRow>
          <FormRow label="CC#">
            <UseInput
              type="text"
              placeholder="Credit Card #"
              onChange={handleCC as unknown as () => void}
              value={CC}
              isRequired id={undefined} onClick={undefined} disabled={undefined} onBlur={undefined} name={undefined} inputClassName={undefined} checked={undefined} step={undefined}            />
          </FormRow>
          <FormRow label="Expiry">
            <UseInput
              type="text"
              placeholder="MM/YY"
              inputClassName="text-right"
              onChange={handleExpiry as unknown as () => void}
              value={expiry}
              isRequired id={undefined} onClick={undefined} disabled={undefined} onBlur={undefined} name={undefined} checked={undefined} step={undefined}            />
          </FormRow>
          <FormRow label="CVV">
            <UseInput
              type="text"
              placeholder="CVV"
              inputClassName="text-right"
              onChange={handleCVV as unknown as () => void}
              value={CVV}
              isRequired id={undefined} onClick={undefined} disabled={undefined} onBlur={undefined} name={undefined} checked={undefined} step={undefined}            />
          </FormRow>
        </>
      ) : (
        <>
          <FormRow label="Transit ID">
            <UseInput
                type="text"
                isRequired
                value={transitID}
                onChange={handleTransitID as unknown as () => void}
                placeholder="Transit ID" id={undefined} onClick={undefined} disabled={undefined} onBlur={undefined} name={undefined} inputClassName={undefined} checked={undefined} step={undefined}            />
          </FormRow>
          <FormRow label="Bank ID">
            <UseInput
                type="text"
                placeholder="Bank ID"
                onChange={handleBankID as unknown as () => void}
                value={bankID}
                isRequired id={undefined} onClick={undefined} disabled={undefined} onBlur={undefined} name={undefined} inputClassName={undefined} checked={undefined} step={undefined}            />
          </FormRow>
          <FormRow label="Account #">
            <UseInput
                type="text"
                placeholder="Account #"
                onChange={handleAccountNum as unknown as () => void}
                value={accountNum}
                isRequired id={undefined} onClick={undefined} disabled={undefined} onBlur={undefined} name={undefined} inputClassName={undefined} checked={undefined} step={undefined}            />
          </FormRow>
          <FormRow label="Account Title">
            <UseInput
                type="text"
                placeholder="Account Title"
                onChange={handleAccountTitle as unknown as () => void}
                value={accountTitle}
                isRequired id={undefined} onClick={undefined} disabled={undefined} onBlur={undefined} name={undefined} inputClassName={undefined} checked={undefined} step={undefined}            />
          </FormRow>
        </>
      )}
    </div>
  );
};

export default CustomerPaymentRight;

// Helper component for consistent layout
const FormRow: React.FC<{ label: string; children: React.ReactNode }> = ({ label, children }) => (
  <div className="grid grid-cols-[170px_auto] mb-[12px]">
    <label className="p-[8px] font-[500] text-[14px]">{label}</label>
    <div className="flex flex-col">{children}</div>
  </div>
);



// import React from "react";
// import UseInput from "../../../../../../../../../components/misc/pureComponents/textinput/InputHook";
// const CustomerPaymentRight = ({
//   paymentType,
//   transitID,
//   setTransitID,
//   accountNum,
//   setAccountNum,
//   bankID,
//   setBankID,
//   accountTitle,
//   setAccountTitle,
//   name,
//   setName,
//   CC,
//   setCC,
//   expiry,
//   setExpiry,
//   CVV,
//   setCVV,
// }) => {
//   const handleTransitID = (e) => {
//     let pCode = e.target.value;
//     pCode = pCode.replace(/\D/g, "");
//     if (pCode.length > 5) {
//       pCode = pCode.slice(0, 5);
//     }
//     setTransitID(pCode);
//   };
//   const handleBankID = (e) => {
//     let pCode = e.target.value;
//     pCode = pCode.replace(/\D/g, "");
//     if (pCode.length > 3) {
//       pCode = pCode.slice(0, 3);
//     }
//     setBankID(pCode);
//   };
//   const handleAccountNum = (e) => {
//     let pCode = e.target.value;
//     pCode = pCode.replace(/\D/g, "");
//     if (pCode.length > 12) {
//       pCode = pCode.slice(0, 12);
//     }
//     setAccountNum(pCode);
//   };
//   const handleCC = (e) => {
//     let pCode = e.target.value;

//     let digitsOnly = pCode.replace(/\D/g, "");

//     if (digitsOnly.length > 16) {
//       digitsOnly = digitsOnly.slice(0, 16);
//     }

//     let formattedInput = digitsOnly
//       .replace(/(\d{4})(?=\d)/g, "$1-")
//       .replace(/(\d{4}-\d{4})(?=\d)/g, "$1-")
//       .replace(/(\d{4}-\d{4}-\d{4})(?=\d)/g, "$1-");

//     setCC(formattedInput);
//   };

//   const handleExpiry = (e) => {
//     let val = e.target.value;

//     let digitsOnly = val.replace(/\D/g, "");

//     if (digitsOnly.length > 4) {
//       digitsOnly = digitsOnly.slice(0, 4);
//     }

//     let formattedInput = digitsOnly;
//     if (digitsOnly.length > 2) {
//       formattedInput = `${digitsOnly.slice(0, 2)}/${digitsOnly.slice(2)}`;
//     }

//     setExpiry(formattedInput);
//   };
//   const handleCVV = (e) => {
//     const num = e.target.value.slice(0, 3);
//     setCVV(num);
//   };
//   const handleAccountTitle = (e) => {
//     setAccountTitle(e.target.value);
//   };
//   const handleName = (e) => {
//     setName(e.target.value);
//   };
//   return (
//     <div className="w-full h-full mx-auto bg-[#E1EFF2] rounded-[6px] border-customgreen  border py-10 px-20 tablet:w-full">
//       {paymentType === "CREDIT_CARD" ? (
//         <>
//           <div className="grid grid-cols-[170px_auto] mb-[12px]">
//             <label className=" p-[8px] font-[500] text-[14px]" htmlFor="code">
//               Name
//             </label>
//             <div className="flex flex-col">
//               <UseInput
//                 type="text"
//                 isRequired={true}
//                 value={name}
//                 onChange={handleName}
//                 // disabled={!!CusteditDetForm?.CUSTOMER_CODE}
//                 placeholder=" Name"
//               />
//             </div>
//           </div>
//           <div className="grid grid-cols-[170px_auto] mb-[12px]">
//             <label className="p-[8px] font-[500] text-[14px]" htmlFor="code">
//               CC#
//             </label>
//             <div className="flex flex-col">
//               <UseInput
//                 type="text"
//                 placeholder="Credit Card #"
//                 onChange={handleCC}
//                 value={CC}
//                 isRequired={true}
//               />
//             </div>
//           </div>
//           <div className="grid grid-cols-[170px_auto] mb-[12px]">
//             <label className="p-[8px] font-[500] text-[14px]" htmlFor="code">
//               Expiry
//             </label>
//             <div className="flex flex-col">
//               <UseInput
//                 type="text"
//                 placeholder="MM/YY"
//                 inputClassName="text-right"
//                 onChange={handleExpiry}
//                 value={expiry}
//                 isRequired={true}
//               />
//             </div>
//           </div>
//           <div className="grid grid-cols-[170px_auto] mb-[12px]">
//             <label className="p-[8px] font-[500] text-[14px]" htmlFor="code">
//               CVV
//             </label>
//             <div className="flex flex-col">
//               <UseInput
//                 type="text"
//                 placeholder="CVV"
//                 inputClassName="text-right"
//                 onChange={handleCVV}
//                 value={CVV}
//                 isRequired={true}
//               />
//             </div>
//           </div>
//         </>
//       ) : (
//         <>
//           <div className="grid grid-cols-[170px_auto] mb-[12px]">
//             <label className=" p-[8px] font-[500] text-[14px]" htmlFor="code">
//               Transit ID
//             </label>
//             <div className="flex flex-col">
//               <UseInput
//                 type="text"
//                 isRequired={true}
//                 value={transitID}
//                 onChange={handleTransitID}
//                 // disabled={!!CusteditDetForm?.CUSTOMER_CODE}
//                 placeholder=" Transit ID"
//               />
//             </div>
//           </div>
//           <div className="grid grid-cols-[170px_auto] mb-[12px]">
//             <label className="p-[8px] font-[500] text-[14px]" htmlFor="code">
//               Bank ID
//             </label>
//             <div className="flex flex-col">
//               <UseInput
//                 type="text"
//                 placeholder="Bank ID"
//                 onChange={handleBankID}
//                 value={bankID}
//                 isRequired={true}
//               />
//             </div>
//           </div>
//           <div className="grid grid-cols-[170px_auto] mb-[12px]">
//             <label className="p-[8px] font-[500] text-[14px]" htmlFor="code">
//               Account #
//             </label>
//             <div className="flex flex-col">
//               <UseInput
//                 type="text"
//                 placeholder="Account #"
//                 onChange={handleAccountNum}
//                 value={accountNum}
//                 isRequired={true}
//               />
//             </div>
//           </div>
//           <div className="grid grid-cols-[170px_auto] mb-[12px]">
//             <label className="p-[8px] font-[500] text-[14px]" htmlFor="code">
//               Account Title
//             </label>
//             <div className="flex flex-col">
//               <UseInput
//                 type="text"
//                 placeholder="Account Title"
//                 onChange={handleAccountTitle}
//                 value={accountTitle}
//                 isRequired={true}
//               />
//             </div>
//           </div>
//         </>
//       )}
//     </div>
//   );
// };

// export default CustomerPaymentRight;
