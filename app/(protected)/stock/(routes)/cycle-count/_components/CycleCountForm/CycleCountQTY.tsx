import React, { useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
// import { UpdateQty } from "../../redux/CycleCountSlice";
import { UpdateQty } from '../../redux/CycleCountSlice';
interface CycleCountQTYProps {
    rowData: {
        PHYCOUDET_ID: string;
        COUNT_QTY: number;
    };
    index: number;
}

const CycleCountQTY: React.FC<CycleCountQTYProps> = ({ rowData, index }) => {

    const CycleCountForm = useSelector((state: any) => state.CycleCountSlice.CycleCountForm[0]);

    const focRef = useRef<HTMLInputElement | null>(null);
    const dispatch = useDispatch();

    const onChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const data = {
            id: rowData.PHYCOUDET_ID,
            qty: e.target.value,
            ind: index,
        };
        dispatch(UpdateQty(data));
    };

    return (
        <div className={`w-full flex items-center bg-[#E1EFF2] px-[3px] justify-center`}>
            <input
                className="w-full outline-none text-center bg-white py-[3px]"
                type="number"
                onChange={onChange}
                value={rowData.COUNT_QTY}
                disabled={
                    CycleCountForm.PC_STATUS === "NEW"
                        ? false
                        : CycleCountForm.PC_STATUS === "Initiated"
                        ? false
                        : true
                }
                ref={focRef}
                onDoubleClick={(e) => (e.target as HTMLInputElement).select()}            />
        </div>
    );
};

export default CycleCountQTY; 