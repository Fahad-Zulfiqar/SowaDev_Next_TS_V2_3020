"use client"

import React, { useState, useRef, useEffect, JSX } from "react"
import ReadToggle from "./ReadToggle"
import CustomNotificationIcon from "./CustomNotificationIcon"
import NotificationsModal from "./notification-modal/NotificationModal"
import { useRouter } from "next/navigation"
import NotificationDetailModal from "./notification-modal/NotificatonDetailModal"
import useApiFetch from "../../customHook/useApiFetch"
import { set } from "date-fns"
import { Inventory } from "../misc/pureComponents/constants/apiConstant"

import { formatDistanceToNow } from "date-fns"

interface NotificationItem {

NOTACK_ID: string | null;
NOT_ID: string | null;
USE_ID_SOURCE: string | null;
  COMMENT: null
  NOTIFICATION_DATE: string | number | Date
  RNUM: number
  TOTALROW: number

  APP_ID_SOURCE: number | null
  SEVERITY: string
  TITLE: string
  BODY: string
  PARAMETERS: any
  SOURCE_ORASEQ: number
  AS_CLEAR: string
}

interface NotificationDropdownProps {
  isNotificationOpen: boolean;
  setIsNotificationOpen: (open: boolean) => void;
}

export default function NotificationDropdown({
  isNotificationOpen,
  setIsNotificationOpen
}: NotificationDropdownProps): JSX.Element {
  //   const [isOpen, setIsOpen] = useState<boolean>(false)
  const [loading, setLoading] = useState(false)

  const [showNotifications, setShowNotifications] = useState(false)
  const [showdetail, setShowDetail] = useState(false)
  const [isActive, setIsActive] = useState<boolean>(false)
  const [menuOpen, setMenuOpen] = useState<boolean>(false)
  const [activeTab, setActiveTab] = useState<"direct" | "watching">("direct")
  const [selectedNotificationItem, setSelectedNotificationItem] = useState<null | NotificationItem>(null)
  const dropdownRef = useRef<HTMLDivElement | null>(null)
  const menuRef = useRef<HTMLDivElement | null>(null)

  const [notifications, setNotifications] = useState<NotificationItem[]>([])
  const token = typeof window !== "undefined" ? localStorage.getItem("tokenSession") : null
  const [error, sendRequest] = useApiFetch()

  useEffect(() => {
    fetchNotifications()
  }, [])

  const fetchNotifications = async () => {
    setLoading(true)
    const payload = {
      data: {
        RNUM_FROM: "1",
        RNUM_TO: "99",
        HIDE_FLAG: "N"
      },
      action: "InventoryWeb",
      method: "GetSysNotification",
      username: "admin",
      type: "rpc",
      tid: "144",
    }

    sendRequest(
      Inventory.GetSysNotification,
      "POST",
      payload,
      (res) => {
        if (res?.Result) {
          setNotifications(res.Result)
          console.log("Notifications fetched:", res.Result)
        }
        setLoading(false)
      },
      token
    )
  }

  const handleDeleteNotification = async (item: NotificationItem) => {
    const data = {
      NOTACK_ID: item.NOTACK_ID,
      NOT_ID: item.NOT_ID,
      // USE_ID: item.USE_ID_SOURCE,
      USE_ID: "3031",
      HIDE_FLAG: "N",
      READ_FLAG: "N",
      COMMENT: item?.COMMENT || null,
    }

    const payload = {
      data,
      action: "InventoryWeb",
      method: "PostSysNotificationAck",
      username: "SALES",
      type: "rpc",
      tid: "144",
    };

    sendRequest(
      Inventory.PostSysNotificationAck,
      "POST",
      payload,
      () => {
        setNotifications((prev) => prev.filter((n) => n.NOT_ID !== item.NOT_ID))
      },
      token
    )
  }

  // const router = useRouter();

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      const target = event.target as Node

      const clickedOutsideDropdown = dropdownRef.current && !dropdownRef.current.contains(target)
      const clickedOutsideMenu = menuRef.current && !menuRef.current.contains(target)

      // Close menu dropdown if clicked outside
      if (menuOpen && clickedOutsideMenu) {
        setMenuOpen(false)
      }

      // Close whole notification dropdown if clicked outside (and not clicking on modal icon)
      // if (clickedOutsideDropdown && isNotificationOpen) {
      //   // setShowNotifications(false); // Optional: also hide modal
      //   setIsNotificationOpen(false);
      // }
    }

    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [menuOpen,])

  return (
    <>
      <div className="relative">
        {/* Dropdown */}
        {/* {isOpen && ( */}
        <div
          ref={dropdownRef}
          className="absolute right-10 top-[3.3rem] z-10 h-[calc(100vh-200px)] w-[540px] overflow-hidden rounded-sm border-[1px] border-gray-400 bg-white font-sans shadow-xl"
        >
          {/* Header */}
          <div className="flex items-center justify-between p-4 pb-2">
            <h3 className="text-2xl font-bold">Notifications</h3>
            <div className="relative flex items-center gap-3">
              {" "}
              {/* increased spacing with gap-6 */}
              {/* Only show unread with tooltip */}
              <div className="group relative flex flex-col items-center">
                <p className="text-md mt-1 cursor-pointer font-semibold text-gray-600 hover:underline">
                  Only show unread
                </p>
                <div className="absolute top-full z-50 mt-1 whitespace-nowrap rounded bg-black px-2 py-1 text-xs text-white opacity-0 transition group-hover:opacity-100">
                  Toggle to show only unread messages
                </div>
              </div>
              {/* ReadToggle with tooltip */}
              <div className="group relative flex flex-col items-center">
                <ReadToggle isActive={isActive} toggleActive={() => setIsActive(!isActive)} />
                <div className="absolute top-full z-50 mt-1 whitespace-nowrap rounded bg-black px-2 py-1 text-xs text-white opacity-0 transition group-hover:opacity-100">
                  Toggle read/unread filter
                </div>
              </div>
              {/* Notification icon with tooltip */}
              <div
                onClick={() => setShowNotifications(true)}
                className="group relative flex cursor-pointer flex-col items-center rounded p-1 transition hover:bg-gray-100"
              >
                <CustomNotificationIcon />
                <div className="absolute top-full z-50 mt-1 whitespace-nowrap rounded bg-black px-2 py-1 text-xs text-white opacity-0 transition group-hover:opacity-100">
                  Open all notifications
                </div>
              </div>
              {/* 3-dot icon with tooltip */}
              <div ref={menuRef} className="group relative z-50 mt-1 flex flex-col items-center">
                <button
                  onClick={() => setMenuOpen(!menuOpen)}
                  className="flex h-8 w-8 items-center justify-center rounded transition hover:bg-gray-100"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    className="h-5 w-5 text-gray-600 transition group-hover:text-black"
                    fill="currentColor"
                  >
                    <circle cx="12" cy="5" r="1.5" />
                    <circle cx="12" cy="12" r="1.5" />
                    <circle cx="12" cy="19" r="1.5" />
                  </svg>
                </button>

                <div className="absolute top-full z-50 mt-1 whitespace-nowrap rounded bg-black px-2 py-1 text-xs text-white opacity-0 transition group-hover:opacity-100">
                  More options
                </div>

                {menuOpen && (
                  <div className="absolute right-0 top-7 z-50 mt-2 w-40 rounded border bg-white shadow-lg">
                    <ul className="z-50 bg-gray-200 text-sm text-gray-700 shadow-lg">
                      <li className="cursor-pointer px-4 py-2 hover:bg-gray-100">Mark all as read</li>
                      <li className="cursor-pointer px-4 py-2 hover:bg-gray-100">Clear notifications</li>
                      <li className="cursor-pointer px-4 py-2 hover:bg-gray-100">Notification settings</li>
                    </ul>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Tabs */}
          <div className="mt-3 flex gap-6 border-b px-4">
            <button
              onClick={() => setActiveTab("direct")}
              className={`text-md pb-2 font-sans font-bold transition ${
                activeTab === "direct"
                  ? "border-b-2 border-blue-500 text-blue-600"
                  : "text-gray-600 hover:text-black hover:underline"
              }`}
            >
              Direct
            </button>
            <button
              onClick={() => setActiveTab("watching")}
              className={`text-md pb-2 font-sans font-bold transition ${
                activeTab === "watching"
                  ? "border-b-2 border-blue-500 text-blue-600"
                  : "text-gray-600 hover:text-black hover:underline"
              }`}
            >
              Watching
            </button>
          </div>

          {/* Scrollable Content */}
          <div className="h-[calc(100%-110px)] overflow-y-auto px-4 pb-4">
            {activeTab === "direct" && (
              <>
                <ul className="mt-4 space-y-2">
                  <li className="text-sm">✉️ New inquiry in your inbox</li>
                </ul>
                <div
                  onClick={() => setShowDetail(true)}
                  className="group relative mt-1 cursor-pointer rounded-md border border-gray-200 bg-white p-4 shadow-sm transition-all duration-150 hover:bg-gray-100 hover:shadow-md"
                >
                  <div className="flex items-start gap-3">
                    {/* Avatar */}
                    <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-green-600 text-sm font-semibold text-white">
                      QA
                    </div>

                    <div className="flex-1">
                      <div className="flex items-start justify-between">
                        <div>
                          {/* Title */}
                          <p className="text-sm font-semibold text-black group-hover:underline">
                            Quality Assurance <span className="font-normal text-gray-500">commented on an issue</span>
                          </p>
                          <p className="mt-0.5 text-xs text-gray-500">1 week ago</p>
                        </div>

                        {/* Blue dot */}
                        <button
                          onClick={(e) => {
                            e.stopPropagation()
                            console.log("Marked as read")
                          }}
                          className="mt-1.5 h-2 w-2 cursor-pointer rounded-full bg-blue-500 transition-transform hover:scale-110"
                          title="Mark as read"
                        />
                      </div>

                      {/* Hover tooltip box (no icon, just on hover) */}
                      <div className="absolute left-10 top-full z-10 mt-2 hidden w-[280px] rounded-md bg-black p-2 text-xs text-white shadow-md group-hover:block">
                        Click to view full task details and comments.
                      </div>

                      {/* Summary */}
                      <p className="mt-2 text-sm text-gray-700 group-hover:underline">
                        🐞 QA for Stock Order: Search shows no results, oversized filter card, dropdown shows "no
                        options," and generat...
                      </p>

                      {/* Tag + status */}
                      <div className="mt-1 text-xs text-gray-500">
                        WXFG-45 • <span className="font-medium text-gray-800">To Do</span>
                      </div>

                      {/* Message */}
                      <div className="mt-3 rounded-md border bg-gray-100 p-2 text-sm text-gray-800 group-hover:underline">
                        What is update on this task? <span className="font-medium text-blue-600">@Nukhba</span>
                      </div>

                      {/* Footer action */}
                      <p className="mt-2 text-sm font-medium text-blue-600 hover:underline">
                        +2 comments from Quality Assurance
                      </p>
                    </div>
                  </div>
                </div>
              </>
            )}

            {activeTab === "watching" && (
              <>
                {loading ? (
                  <div className="px-4 py-8 text-center text-sm text-gray-500 cursor-pointer " onClick={fetchNotifications}>🔄 Loading notifications...</div>
                ) : notifications.length > 0 ? (
                  notifications.map((item) => (
                    <div
                    key={item.NOTACK_ID}
                      onClick={() => {
                        setSelectedNotificationItem(item);
                        setShowDetail(true);
                      }}
                      className="group relative mt-1 cursor-pointer rounded-md border border-gray-200 bg-white p-4 shadow-sm transition-all duration-150 hover:bg-gray-100 hover:shadow-md"
                    >
                      <div className="flex items-start gap-3">
                        <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-green-600 text-sm font-semibold text-white">
                          QA
                        </div>
                        <div className="flex-1">
                          <div className="flex justify-between">
                            <p className="text-sm font-semibold text-black group-hover:underline">{item.TITLE}</p>
                            {item.NOTIFICATION_DATE && (
                              <span className="text-xs text-gray-400">
                                {formatDistanceToNow(new Date(item.NOTIFICATION_DATE), { addSuffix: true })}
                              </span>
                            )}
                          </div>
                          <span className="text-xs text-gray-500">ID: {item.NOT_ID}</span>
                          <div
                            className="mt-2 text-sm text-gray-700 group-hover:underline"
                            dangerouslySetInnerHTML={{ __html: item.BODY }}
                          />
                          <div className="mt-1 text-xs text-gray-500">
                            Severity: <span className="font-medium text-red-600">{item.SEVERITY}</span>
                          </div>
                          <div className="mt-1 text-xs text-gray-500">
                            Comment: <span className="font-medium text-red-600">{item?.COMMENT}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="px-4 py-6 text-center text-sm text-gray-400">No notifications found.</div>
                )}
              </>
            )}
          </div>
        </div>
        {/* )} */}
      </div>
      <div className="w-screen">
        {showNotifications && (
          <NotificationsModal notification={notifications} onClose={() => setShowNotifications(false)}   onDelete={handleDeleteNotification} />
        )}
        {showdetail && <NotificationDetailModal onClose={() => setShowDetail(false)}  notificationItem={selectedNotificationItem}   onRefreshNotifications={fetchNotifications} />}
      </div>
    </>
  )
}
