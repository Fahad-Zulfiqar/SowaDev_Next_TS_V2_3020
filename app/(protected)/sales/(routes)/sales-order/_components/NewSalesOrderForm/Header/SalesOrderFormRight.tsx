import React from "react";
import UseInput from "../../../../../../../../components/misc/pureComponents/textinput/InputHook";
import UseSelect from "../../../../../../../../components/misc/pureComponents/textinput/UseSelect";

interface OptionType {
  label: string;
  value?: string | number;
}

const SalesOrderFormRight: React.FC = () => {
  const options: OptionType[] = [{ label: "hello" }];

  return (
    <div className="w-full h-full mx-auto bg-[#E1EFF2] rounded-[6px] border-customgreen border py-10 px-20 tablet:w-full">
      {/* PO# */}
      <div className="grid grid-cols-[170px_auto] mb-[12px]">
        <label className="p-[8px] font-[500] text-[14px]" htmlFor="po">
          PO#
        </label>
        <UseInput
          type="text"
          isRequired={true}
          placeholder=" PO #"
          id="po" onClick={undefined} disabled={undefined} value={undefined} onBlur={undefined} name={undefined} inputClassName={undefined} checked={undefined} step={undefined}        />
      </div>

      {/* Tracking# */}
      <div className="grid grid-cols-[170px_auto] mb-[12px]">
        <label className="p-[8px] font-[500] text-[14px]" htmlFor="tracking">
          Tracking#
        </label>
        <UseInput
          type="text"
          isRequired={true}
          placeholder=" Tracking #"
          id="tracking" onClick={undefined} disabled={undefined} value={undefined} onBlur={undefined} name={undefined} inputClassName={undefined} checked={undefined} step={undefined}        />
      </div>

      {/* Reference# */}
      <div className="grid grid-cols-[170px_auto] mb-[12px]">
        <label className="p-[8px] font-[500] text-[14px]" htmlFor="reference">
          Reference#
        </label>
        <UseInput
          type="text"
          isRequired={true}
          placeholder=" Reference #"
          id="reference" onClick={undefined} disabled={undefined} value={undefined} onBlur={undefined} name={undefined} inputClassName={undefined} checked={undefined} step={undefined}        />
      </div>

      {/* Ship To / Bill To */}
      <div className="grid grid-cols-[auto_auto] gap-4 mb-[12px]">
        {/* Ship To */}
        <div className="grid grid-cols-[170px_auto] relative">
          <label className="p-[8px] font-[500] text-[14px]" htmlFor="shipTo">
            Ship to
          </label>
          <div className="grid grid-cols-[auto] text-[14px] gap-4 relative">
            <UseSelect
              options={options}
              optionKeyId="label"
              optionKeyValue="label"
              placeholder="please select" id={undefined} value={undefined} onChange={undefined} onBlur={undefined} disabled={undefined} required={undefined}            />
          </div>
        </div>

        {/* Bill To */}
        <div className="grid grid-cols-[170px_auto] relative">
          <label className="p-[8px] font-[500] text-[14px]" htmlFor="billTo">
            Bill to
          </label>
          <div className="grid grid-cols-[auto] text-[14px] gap-4 relative">
            <UseSelect
              options={options}
              optionKeyId="label"
              optionKeyValue="label"
              placeholder="please select" id={undefined} value={undefined} onChange={undefined} onBlur={undefined} disabled={undefined} required={undefined}            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default SalesOrderFormRight;



// import React from "react";
// import UseInput from "../../../../../../../../components/misc/pureComponents/textinput/InputHook";
// import UseSelect from "../../../../../../../../components/misc/pureComponents/textinput/UseSelect";

// const SalesOrderFormRight = () => {
//   const options = [{ label: "hello" }];

//   return (
//     <div className="w-full h-full mx-auto bg-[#E1EFF2] rounded-[6px] border-customgreen  border py-10 px-20 tablet:w-full">
//       <div className="grid grid-cols-[170px_auto] mb-[12px]">
//         <label className="p-[8px] font-[500] text-[14px]" htmlFor="code">
//           PO#
//         </label>
//         <UseInput
//           type="text"
//           isRequired={true}
//           // value={kitBarcode}
//           // onChange={handleBarcode}
//           placeholder=" PO #"
//         />
//       </div>
//       <div className="grid grid-cols-[170px_auto] mb-[12px]">
//         <label className="p-[8px] font-[500] text-[14px]" htmlFor="code">
//           Tacking#
//         </label>
//         <UseInput
//           type="text"
//           isRequired={true}
//           // value={kitBarcode}
//           // onChange={handleBarcode}
//           placeholder=" Tracking #"
//         />
//       </div>
//       <div className="grid grid-cols-[170px_auto] mb-[12px]">
//         <label className="p-[8px] font-[500] text-[14px]" htmlFor="code">
//           Reference#
//         </label>
//         <UseInput
//           type="text"
//           isRequired={true}
//           // value={kitBarcode}
//           // onChange={handleBarcode}
//           placeholder=" Reference #"
//         />
//       </div>
//       <div className="grid grid-cols-[auto_auto] gap-4 mb-[12px]">
//         <div className="grid grid-cols-[170px_auto] relative">
//           <label className="p-[8px] font-[500] text-[14px]" htmlFor="code">
//             Ship to
//           </label>
//           <div className="grid grid-cols-[auto] text-[14px] gap-4 relative">
//             <UseSelect
//               options={options}
//               optionKeyId="label"
//               optionKeyValue="label"
//               // value={uow}
//               // onChange={handleSelectSWUoW}
//               placeholder="please select"
//             />
//           </div>
//         </div>
//         <div className="grid grid-cols-[170px_auto] relative">
//           <label className="p-[8px] font-[500] text-[14px]" htmlFor="code">
//             Bill to
//           </label>
//           <div className="grid grid-cols-[auto] text-[14px] gap-4 relative">
//             <UseSelect
//               options={options}
//               optionKeyId="label"
//               optionKeyValue="label"
//               // value={uowSW}
//               // onChange={handleSelectSWUoW}
//               placeholder="please select"
//             />
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default SalesOrderFormRight;
