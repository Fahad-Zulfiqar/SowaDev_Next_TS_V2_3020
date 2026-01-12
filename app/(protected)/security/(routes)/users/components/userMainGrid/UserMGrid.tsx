import { CgProfile } from "react-icons/cg";
import Tooltip from "../../../../../../../components/misc/pureComponents/tooltip/Tooltip"
import { UserMGridProps } from "../../types/userTypes";
export default function UserMGrid({rowData}:UserMGridProps) {

    return (
        <div className="flex h-full w-full items-center justify-center text-[30px] text-gray-300">
            {/* <Tooltip content={rowData.USE_ID_PREPARED_BY}> */}
            <Tooltip content="">
                <CgProfile />
            </Tooltip>
        </div>
    )

}