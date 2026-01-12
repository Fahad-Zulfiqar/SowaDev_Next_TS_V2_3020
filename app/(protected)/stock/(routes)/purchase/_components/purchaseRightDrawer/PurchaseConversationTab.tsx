import React, { useState } from "react"

import { GrAttachment } from "react-icons/gr"
import { FiAtSign } from "react-icons/fi"
import { MdAccessTime } from "react-icons/md"
import { IoMdNotificationsOutline } from "react-icons/io"
import { PiDotsThreeBold } from "react-icons/pi"
import { BsReply } from "react-icons/bs"
// import LikeReactionButton from "../../../../../../components/misc/rightdrawer/LikeReactionButton"

import { useDispatch, useSelector } from "react-redux"
import { setChatData, setPostLikes } from "../../redux/Purchase.slice"

import { getCurrentDateTime, timeAgo } from "../../../../../../../components/misc/pureComponents/rightdrawer/Functions"
import QuillEditor from "../../../../../../../components/misc/pureComponents/editor/QuillEditor"
import { Message } from "../../../../../../../components/misc/pureComponents/rightdrawer/Message"
import { RootState } from "../../../../../../../redux/store"

interface ConversationTabProps {
  data: {
    PO_NUMBER: string
    // Add other properties if needed
  }
}

interface ChatMessage {
  id: number
  po_number: string
  username: string
  message: string
  date: string
  likes: number
  likedBy: string[] // or number[] if user IDs are numbers
}

interface LikePayload {
  postId: number
  userId: number
}

const ConversationTab: React.FC<ConversationTabProps> = ({ data }) => {
  const [inputAnim, setInputAnim] = useState<boolean>(false)
  const [isEditor, setIsEditor] = useState<boolean>(false)
  const [isReply, setIsReply] = useState<boolean>(false)

  function editorHandler(html: string, text: string) {
    //console.log(html,text)
  }
  //conversation
  let data1 = useSelector((state: RootState) => state.PurchaseSlices.editorData)
  let chatData = useSelector((state: RootState) => state.PurchaseSlices.ChatData)

  let po_number = data?.PO_NUMBER
  let newData = chatData.filter((item) => item.po_number == po_number).sort((a, b) => b.id - a.id)

  // console.log(newData)

  let username = useSelector((state: RootState) => state.PurchaseSlices.username)
  let userId = useSelector((state: RootState) => state.PurchaseSlices.user_ID)

  let dispatch = useDispatch()
  const updateHandler = () => {
    let payload: ChatMessage = {
      id: Date.now(),
      po_number: po_number,
      username: username,
      message: data1,
      date: getCurrentDateTime(),
      likes: 0,
      likedBy: [],
    }
    dispatch(setChatData(payload))
    setIsEditor(false)
  }

  const likeHandler = (id: number) => {
    //console.log("like")

    let payload: LikePayload = {
      postId: id,
      userId: userId,
    }

    dispatch(setPostLikes(payload))
  }

  //console.log(newData)

  return (
    <div className="flex h-[85vh] flex-col gap-10 overflow-auto bg-white">
      {isEditor ? (
        ""
      ) : (
        <div
          onMouseDown={() => setInputAnim(true)}
          onMouseUp={() => setInputAnim(false)}
          onClick={() => setIsEditor(true)}
          className="flex h-[45px] w-full items-center justify-center"
        >
          <div
            style={{ width: inputAnim ? "95%" : "100%", height: inputAnim ? "95%" : "100%" }}
            className="mt-[30px] cursor-pointer rounded-[8px] border border-[#0073ea] px-[20px] py-[10px] text-[16px] text-customblack hover:bg-[#6768791a]"
          >
            Write an update...
          </div>
        </div>
      )}
      <div className="mb-0 mt-0 text-right hover:text-blue-500"> Write updates via email</div>
      <div className="justify-content mx-auto mt-20 h-screen max-w-sm items-center p-6">
        <div className="item-center pl-16">
          <div className="pl-26 items-center justify-center">
            <img
              className="h-100 w-100"
              src="https://cdn.monday.com/images/pulse-page-empty-state.svg"
              alt="pulse-page-e"
            />
          </div>
        </div>
        <div>
          <h1 className="justify-content:center font-semiblod mt-6 text-nowrap pl-16 text-2xl text-[26px] text-black">
            No updates yet for this item
          </h1>
          <p className="mt-4 text-nowrap text-base">
            Be the first one to update about progress, mention someone
            <br />
            <span className="justify-content: center p-10"> or upload files to share with your team members</span>
          </p>
        </div>
      </div>
      {isEditor && (
        <div className="mt-[20px] flex flex-col gap-1">
          <QuillEditor toolid={"drawerHome"} func={editorHandler} data={data}/>
          <div className="flex items-center justify-between">
            <div className="flex">
              <button className="flex items-center gap-2 rounded-[4px] px-[14px] py-[5px] text-[14px] text-customblack hover:bg-customHover">
                <GrAttachment className="text-[14px] text-customIcon" />
                Add files
              </button>
              <button className="flex items-center rounded-[4px] px-[14px] py-[5px] text-[14px] text-customblack hover:bg-customHover">
                GIF
              </button>
              <button className="flex items-center gap-2 rounded-[4px] px-[14px] py-[5px] text-[14px] text-customblack hover:bg-customHover">
                <FiAtSign className="text-[14px] text-customIcon" />
                Mention
              </button>
            </div>
            <button
              onClick={updateHandler}
              className="rounded-[4px] bg-[#0073ea] p-1 px-2 text-white focus:bg-[#3b79bb]"
            >
              Update
            </button>
          </div>
        </div>
      )}
      {newData &&
        newData.map((data, index) => (
          <div key={index} className="rounded-[8px] border">
            <div className="flex items-center justify-between p-3">
              <div className="flex items-center gap-2">
                <div className="flex h-[40px] w-[40px] items-center justify-center rounded-full bg-yellow-500 text-[20px] font-semibold text-white">
                  {data.username?.charAt(0).toUpperCase()}
                </div>
                <div className="flex items-center gap-1">
                  <p className="text-[18px]">{data.username}</p>
                  <div className="h-[7px] w-[7px] rounded-full bg-green-600"></div>
                </div>
              </div>
              <div className="flex items-center gap-2 text-customblack">
                <div className="flex items-center gap-1">
                  <MdAccessTime className="text-[16px] text-customIcon" />
                  {timeAgo(data.date)}
                </div>
                <div>
                  <IoMdNotificationsOutline className="text-[16px] text-customIcon" />
                </div>
                <div>
                  <PiDotsThreeBold className="text-[16px] text-customIcon" />
                </div>
              </div>
            </div>
            <p className="min-h-[80px] p-3">
              <Message string={data.message} />
            </p>
            <div className="flex h-[40px] border-t border-[#bac5f1]">
              <button className="flex flex-[0.5] items-center justify-center gap-1 border-r border-[#d0d4e4]">
                {data.likes == 0 ? "" : data.likes}
                <img src="/icons/thumbs-up.png" className="h-[14px] w-[14px]" alt="thumbs up image" />
                <p className="text-[16px]" onClick={() => likeHandler(data.id)}>
                  {data.likes == 1 || data.likes == 0 ? "Like" : "Likes"}
                </p>
              </button>
              <button onClick={() => setIsReply(true)} className="flex flex-[0.5] items-center justify-center gap-1">
                <div>
                  <BsReply className="text-[18px] text-customIcon" />
                  {/* <LikeReactionButton/> */}
                </div>
                <p className="text-[16px]">Reply</p>
              </button>
            </div>
          </div>
        ))}
    </div>
  )
}

export default ConversationTab
