import React from "react"
import UseInput from "../../../../../../../components/misc/pureComponents/textinput/InputHook"

const NewSalesOrderTotal: React.FC = () => {
  return (
    <div>
      {/* Sub Total */}
      <div className="mb-[12px] grid grid-cols-[130px_auto]">
        <label className="p-[8px] text-[14px] font-[500]" htmlFor="subtotal">
          Sub Total
        </label>
        <UseInput
          type="number"
          isRequired={true}
          placeholder=" Subtotal"
          id="subtotal"
          onClick={undefined}
          disabled={undefined}
          value={undefined}
          onBlur={undefined}
          name={undefined}
          inputClassName={undefined}
          checked={undefined}
          step={undefined}
        />
      </div>

      {/* Shipping */}
      <div className="mb-[12px] grid grid-cols-[130px_auto]">
        <label className="p-[8px] text-[14px] font-[500]" htmlFor="shipping">
          Shipping
        </label>
        <UseInput
          type="number"
          placeholder="Shipping"
          id="shipping"
          onClick={undefined}
          disabled={undefined}
          isRequired={undefined}
          value={undefined}
          onBlur={undefined}
          name={undefined}
          inputClassName={undefined}
          checked={undefined}
          step={undefined}
        />
      </div>

      {/* Tax */}
      <div className="mb-[12px] grid grid-cols-[130px_auto]">
        <label className="p-[8px] text-[14px] font-[500]" htmlFor="tax">
          Tax
        </label>
        <UseInput
          type="number"
          placeholder=" Tax"
          id="tax"
          onClick={undefined}
          disabled={undefined}
          isRequired={undefined}
          value={undefined}
          onBlur={undefined}
          name={undefined}
          inputClassName={undefined}
          checked={undefined}
          step={undefined}
        />
      </div>

      {/* Total */}
      <div className="mb-[12px] grid grid-cols-[130px_auto]">
        <label className="p-[8px] text-[14px] font-[500]" htmlFor="total">
          Total
        </label>
        <UseInput
          type="number"
          placeholder="Total"
          id="total"
          onClick={undefined}
          disabled={undefined}
          isRequired={undefined}
          value={undefined}
          onBlur={undefined}
          name={undefined}
          inputClassName={undefined}
          checked={undefined}
          step={undefined}
        />
      </div>
    </div>
  )
}

export default NewSalesOrderTotal

// import React from "react";
// import UseInput from "../../../../../../../components/misc/pureComponents/textinput/InputHook";
// const NewSalesOrderTotal = () => {
//   return (
//     <div>
//       <div className="grid grid-cols-[130px_auto] mb-[12px]">
//         <label className="p-[8px] font-[500] text-[14px]" htmlFor="code">
//           Sub Total
//         </label>
//         <UseInput
//           type="number"
//           isRequired={true}
//           // value={kitBarcode}
//           // onChange={handleBarcode}
//           placeholder=" Subtotal"
//         />
//       </div>
//       <div className="grid grid-cols-[130px_auto] mb-[12px]">
//         <label className="p-[8px] font-[500] text-[14px]" htmlFor="code">
//           Shipping
//         </label>
//         <UseInput
//           type="number"
//           //   isRequired={true}
//           // value={kitBarcode}
//           // onChange={handleBarcode}
//           placeholder="Shipping"
//         />
//       </div>
//       <div className="grid grid-cols-[130px_auto] mb-[12px]">
//         <label className="p-[8px] font-[500] text-[14px]" htmlFor="code">
//           Tax
//         </label>
//         <UseInput
//           type="number"
//           //   isRequired={true}
//           // value={kitBarcode}
//           // onChange={handleBarcode}
//           placeholder=" Tax"
//         />
//       </div>
//       <div className="grid grid-cols-[130px_auto] mb-[12px]">
//         <label className="p-[8px] font-[500] text-[14px]" htmlFor="code">
//           Total
//         </label>
//         <UseInput
//           type="number"
//           //   isRequired={true}
//           // value={kitBarcode}
//           // onChange={handleBarcode}
//           placeholder="Total"
//         />
//       </div>
//     </div>
//   );
// };

// export default NewSalesOrderTotal;
