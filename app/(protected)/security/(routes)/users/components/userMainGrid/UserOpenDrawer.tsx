import { useState } from "react";
import { GrExpand } from "react-icons/gr";

export default function OpenDrawer() {

    const [isModalOpen, setIsModalOpen] = useState(false)
    const handleOpenModal = () => {
        // dispatch(openForm(index)) 
        setIsModalOpen(true)
        // sendRequest(baseUrlESS, "POST", getOpenSession, getSessionRes, token)
    }
    return (
        <div className="ml-2">
            <div onClick={handleOpenModal} className="mr-2 hidden cursor-pointer items-center group-hover:flex">
                <GrExpand className="mr-2" />
                Open
            </div>
        </div>
    )
}