"use client";

import React, { useState } from "react";
import { FaTag, FaTrash } from "react-icons/fa";
import { MdVisibility, MdFlag } from "react-icons/md";
import ReadToggle from "../ReadToggle";

interface NotificationModalProps {
  onClose: () => void;
  notification: any[];
  onDelete: (item: any) => void;
}

const NotificationCard = ({
  name,
  timestamp,
  message,
  description,
  taskId,
  status,
  comment,
  onDelete
}: {
  name: string;
  timestamp: string;
  message: string;
  description: string;
  taskId: string;
  status: string;
  comment: string;
  onDelete: (item: any) => void;
}) => (
  <div className="bg-white rounded-md p-4 shadow-sm border border-gray-200 hover:bg-gray-50 transition cursor-pointer">
    <div className="flex items-start gap-3 group">
      <div className="flex-shrink-0 w-9 h-9 bg-green-600 text-white rounded-full flex items-center justify-center font-semibold text-sm">
        QA
      </div>
      <div className="flex-1">
        <div className="flex justify-between">
          <p className="text-sm font-semibold text-black group-hover:underline">
            {name} <span className="font-normal text-gray-500">{message}</span>
          </p>
          <span className="text-xs text-gray-400 whitespace-nowrap">{timestamp}</span>
        </div>
        <p className="text-sm text-gray-800 mt-1 group-hover:underline">{description}</p>
        <div className="text-xs text-gray-500 mt-1">
          {taskId} • <span className="text-gray-800 font-medium">{status}</span>
        </div>
        <div className="mt-3 p-2 bg-gray-100 rounded-md text-sm text-gray-800 border">
          {comment}
        </div>
    {/* 🔥 Delete icon */}
      </div>
    <button
   onClick={onDelete}
      className="text-gray-500 hover:text-red-600"
      title="Delete Notification"
    >
      🗑️
    </button>
    </div>
  </div>
);

const NotificationsModal: React.FC<NotificationModalProps> = ({ onClose, notification, onDelete }) => {
  const [isActive, setIsActive] = useState<boolean>(false);
  const [activeTab, setActiveTab] = useState<'direct' | 'watching'>('direct');

  return (
    <div className="fixed inset-0 z-50 bg-black/30 flex justify-center w-[100%] h-screen py-5">
      <div className="w-[90%] bg-white h-full overflow-y-hidden shadow-lg flex">
        {/* Sidebar */}
        <aside className="w-[240px] border-r text-sm overflow-y-auto sticky top-0 h-full bg-white p-6 space-y-3">
          <div
            className={`cursor-pointer px-3 py-2 rounded flex items-center gap-2 hover:bg-gray-100 transition ${
              activeTab === 'direct' ? 'bg-blue-50 text-blue-600 font-semibold' : 'text-gray-700'
            }`}
            onClick={() => setActiveTab('direct')}
            title="Direct notifications assigned to you"
          >
            <MdFlag /> Direct
          </div>
          <div
            className={`cursor-pointer px-3 py-2 rounded flex items-center gap-2 hover:bg-gray-100 transition ${
              activeTab === 'watching' ? 'bg-blue-50 text-blue-600 font-semibold' : 'text-gray-700'
            }`}
            onClick={() => setActiveTab('watching')}
            title="Notifications you're watching"
          >
            <MdVisibility /> Watching
          </div>
          <div className="mt-6 text-xs text-gray-400 uppercase tracking-wider">Products</div>
          <div className="text-gray-700 px-3 py-2 hover:bg-gray-100 rounded cursor-pointer flex items-center gap-2">
            <FaTag /> All products
          </div>
          <div className="text-gray-700 px-3 py-2 hover:bg-gray-100 rounded cursor-pointer flex items-center gap-2">
            <FaTag /> Jira
          </div>
          <div className="text-gray-700 px-3 py-2 hover:bg-gray-100 rounded cursor-pointer flex items-center gap-2">
            <FaTag /> Confluence
          </div>
        </aside>

        {/* Content Area */}
        <div className="flex-1 h-full overflow-y-auto">
          {/* Header */}
          <div className="sticky top-0 bg-white z-10 px-6 pt-6 pb-4 border-b">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold">Notifications</h2>
              <button onClick={onClose} className="text-sm text-gray-500 hover:underline">
                Close
              </button>
            </div>
            <div className="mt-4 flex justify-between items-center">
              <h3 className="text-lg font-semibold">Latest</h3>
              <div className="flex items-center gap-6 text-sm">
                <button className="hover:underline">Mark all as read</button>
                <div className="flex items-center gap-2 group relative">
                  <span className="hover:underline cursor-pointer">Only show unread</span>
                  <ReadToggle isActive={isActive} toggleActive={() => setIsActive(!isActive)} />
                  <div className="absolute top-full mt-1 left-1/2 -translate-x-1/2 px-2 py-1 text-xs text-white bg-black rounded opacity-0 group-hover:opacity-100 transition whitespace-nowrap">
                    Toggle to show only unread notifications
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <main className="px-6 py-4 space-y-4">
            {activeTab === 'direct' && (
              <>
                {notification.map((item: any) => (
                  <NotificationCard
                  key={item.NOTACK_ID}
                    name={item.TITLE || 'System'}
                    timestamp={new Date(item.NOTIFICATION_DATE).toLocaleString()}
                    message="notification"
                    description={item.BODY || ''}
                    taskId={`ID: ${item.NOT_ID}`}
                    status={item.SEVERITY || 'INFO'}
                    comment={item.COMMENT || '—'}
                    onDelete={() => onDelete(item)}
                  />
                ))}
              </>
            )}

            {activeTab === 'watching' && (
              <>
                {Array.from({ length: 12 }).map((_, i) => (
                  <NotificationCard
                    key={i}
                    name="Quality Assurance"
                    timestamp="2 days ago"
                    message="mentioned you in a comment"
                    description="@Akmal Save and Close button issue in inventory form"
                    taskId="ES-31"
                    status="In Progress"
                    comment="BugSniperAli: What is the status? @V1" onDelete={function (item: any): void {
                      throw new Error("Function not implemented.");
                    } }                    // onDelete={() => onDelete(item)}
                  />
                ))}
              </>
            )}
          </main>
        </div>
      </div>
    </div>
  );
};

export default NotificationsModal;
