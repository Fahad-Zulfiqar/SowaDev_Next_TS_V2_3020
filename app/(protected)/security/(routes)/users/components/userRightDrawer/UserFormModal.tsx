import { useState } from "react";
import { BiMessageRoundedAdd } from "react-icons/bi"
import RightDrawer from "../../../../../../../components/misc/pureComponents/rightdrawer/RightDrawer"

export default function UserFormModal() {
    const [isDrawer, setIsDrawer] = useState(false);
    console.log('userFormModal clicking')
    const handleOpenDrawer = () => {
        setIsDrawer(true);
    };
    const handleCloseDrawer = () => {
        setIsDrawer(false);
    };
    const tabs = [
        {
            label: "Updates",
            icon: "",
            content: ""
        },
        {
            label: "Files",
            content: "",
        },
        {
            label: "Activity Log",
            content: <div>this is activity content</div>
        }
    ]
    return (
        <div className="">
            <BiMessageRoundedAdd
                onClick={handleOpenDrawer}
                className="text-[22px] text-[#676879] hover:text-[#579BFC] "
            />
            <RightDrawer isOpen={isDrawer} onClose={handleCloseDrawer} heading={'123456'} tabs={tabs} />

        </div>
    )
}