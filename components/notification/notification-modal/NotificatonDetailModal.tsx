"use client";

import React, { useState } from "react";
import useApiFetch from "../../../customHook/useApiFetch";
import { Inventory } from "../../misc/pureComponents/constants/apiConstant";

// import JoditEditor from 'jodit-react';

import dynamic from 'next/dynamic';

const JoditEditor = dynamic(() => import('jodit-react'), {
  ssr: false,
});
import { useRef, useMemo } from 'react';


interface NotificationDetailModalProps {
  onClose: () => void;
  onRefreshNotifications: () => void; 
  notificationItem: {
    NOTACK_ID: string | null;
    NOT_ID: string  | null;
    USE_ID_SOURCE: string | null;
    COMMENT: string | null;
  } | null; // ← add null here
}

const NotificationDetailModal: React.FC<NotificationDetailModalProps> = ({ onClose, notificationItem ,  onRefreshNotifications}) => {
  const [comment, setComment] = useState(notificationItem?.COMMENT || "");
  const [isSaving, setIsSaving] = useState(false);
  const [error, sendRequest] = useApiFetch();

  const editor = useRef(null);

  const config = useMemo(() => ({
    uploader: {
      insertImageAsBase64URI: true,
    },
    readonly: false,
    height: 300,
    showPlaceholder: false,
    removeButtons: ['source'],
  }), []);

  const handleSaveComment = () => {
    setIsSaving(true);
  
    if (!notificationItem) return;

     // ✨ Sanitize comment: remove all tags and special HTML entities like &nbsp;
  const plainComment = comment
  .replace(/<[^>]*>/g, '')       // remove HTML tags
  .replace(/&nbsp;/g, ' ')       // convert &nbsp; to normal space
  .replace(/&[a-z]+;/gi, '')     // remove other entities like &lt;, &gt;
  .trim();                       // trim whitespace
  
    const data = {
      NOTACK_ID: notificationItem.NOTACK_ID,
      NOT_ID: notificationItem.NOT_ID,
      // USE_ID: notificationItem.USE_ID_SOURCE,
      USE_ID: "3031",
      HIDE_FLAG: "N",
      READ_FLAG: "N",
      COMMENT: plainComment,
    };
  
    const rpcPayload = {
      data,
      action: "InventoryWeb",
      method: "PostSysNotificationAck",
      username: "SALES",
      type: "rpc",
      tid: "144",
    };
  
    console.log("Sending payload:", rpcPayload);
  
    sendRequest(
      Inventory.PostSysNotificationAck,
      "POST",
      rpcPayload,
      () => {
        setIsSaving(false);
        onClose();
        onRefreshNotifications();
      },
      typeof window !== "undefined" ? localStorage.getItem("tokenSession") : null
    );
  };
  

  return (
    <div className="fixed inset-0 bg-black/30 z-50 flex justify-center items-center p-6">
      <div className="w-[600px] bg-white rounded shadow-lg p-6">
      <div className="flex justify-end">
    <button
      onClick={onClose}
      className="text-gray-500 hover:text-gray-700 text-xl font-bold focus:outline-none"
      aria-label="Close"
    >
      ×
    </button>
  </div>
        <h2 className="text-xl font-bold mb-4">Notification Details</h2>

        {/* <div className="mb-4">
          <label className="block text-sm font-semibold mb-1">Comment</label>
          <textarea
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            rows={4}
            className="w-full border border-gray-300 rounded p-2 text-sm"
            placeholder="Type your comment here..."
          />
        </div> */}

<div className="mb-4">
      <label className="block text-sm font-semibold mb-1">Comment</label>
      <JoditEditor
        ref={editor}
        value={comment}
        config={config}
        onChange={(newContent) => setComment(newContent)}

        // onChange={(newContent) => {
        //   const plain = newContent.replace(/<[^>]+>/g, '').trim();
        //   setComment(plain);
        // }}
      />
    </div>

        <div className="flex justify-end gap-3">
          <button
            onClick={handleSaveComment}
            disabled={isSaving}
            className="bg-blue-600 text-white px-4 py-2 text-sm rounded hover:bg-blue-700 disabled:opacity-50"
          >
            {isSaving ? "Saving..." : "Save"}
          </button>
          <button
            onClick={onClose}
            className="text-sm px-4 py-2 rounded border border-gray-300 hover:bg-gray-100"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};

export default NotificationDetailModal;





// "use client";

// import React, { useState } from "react";


// interface NotificationModalProps {
//     onClose: () => void;
//   }

// const NotificationDetailModal : React.FC<NotificationModalProps> = ({ onClose })=> {
//   const [comment, setComment] = useState("");

//   return (
//     <div className="p-10 h-screen fixed inset-0 z-50 bg-black/30">
//     <div className="w-full flex bg-gray-50">
//       {/* Left Sidebar */}
//       <div className="w-[20%] border-r border-gray-200 p-4 bg-white">
//         {/* You can add filters, metadata, or links here */}
//         <p className="text-sm text-gray-500">Left Sidebar</p>
//       </div>

//       {/* Center Content */}
//       <div className="w-[60%] p-6 bg-white">
//         <div className="text-sm text-gray-500 flex items-center gap-2">
//           <span>Projects</span>
//           <span>/</span>
//           <span className="text-blue-600 font-semibold">EUT SOWA</span>
//           <span>/</span>
//           <span className="text-red-600 font-semibold">🐞 ES-77</span>
//         </div>

//         <h1 className="text-2xl font-bold mt-4 mb-2">
//           @Zaid Fix Brand Issue ~ Cannot edit code, Feature flag missing
//         </h1>

//         <button className="bg-white text-sm border border-gray-300 rounded px-3 py-1 hover:bg-gray-100">
//           + Add
//         </button>

//         {/* Description field */}
//         <div className="mt-6">
//           <label className="block text-sm font-medium mb-1">Description</label>
//           <div className="border border-gray-300 rounded p-3 bg-white">
//             <p className="text-gray-500">
//               Pro tip: Type / to add tables, images, code blocks, and more.
//             </p>
//           </div>
//           <div className="mt-2 text-sm text-gray-700">
//             <strong>Environment</strong>
//             <ol className="list-decimal ml-5 mt-1 space-y-1">
//               <li>Code Field cannot be edit</li>
//               <li>Feature Flag is missing to show brands at homepage</li>
//               <li>Delete button should be positioned in center of image box preview or in below center</li>
//             </ol>
//           </div>
//           <img
//             src="/attachments/BRAND-2025.png"
//             alt="Screenshot"
//             className="mt-4 rounded border max-w-xl"
//           />
//           <p className="mt-1 text-sm text-gray-600">@BugSniperAli (Ali Hasnain)</p>
//         </div>

//         {/* Attachments */}
//         <div className="mt-6">
//           <h3 className="font-semibold text-sm mb-1">Attachments</h3>
//           <img
//             src="/attachments/BRAND-2025-thumb.png"
//             alt="attachment preview"
//             className="rounded border max-w-xs"
//           />
//         </div>

//         {/* Confluence */}
//         <div className="mt-6">
//           <h3 className="font-semibold text-sm">Confluence content</h3>
//           <div className="mt-1 text-sm border border-gray-200 rounded p-2 bg-gray-50">
//             Known errors
//           </div>
//         </div>

//         {/* Activity / Comments */}
//         <div className="mt-6">
//           <h3 className="font-semibold text-sm mb-2">Activity</h3>
//           <div className="flex gap-3 text-sm border-b pb-2 mb-3">
//             <button className="font-semibold border-b-2 border-blue-600">Comments</button>
//             <button className="text-gray-500">History</button>
//             <button className="text-gray-500">Work log</button>
//           </div>

//           <div className="flex items-start gap-3">
//             <div className="w-8 h-8 rounded-full bg-blue-500 text-white flex items-center justify-center text-sm font-bold">
//               V
//             </div>
//             <div className="flex-1">
//               <textarea
//                 value={comment}
//                 onChange={(e) => setComment(e.target.value)}
//                 className="w-full border border-gray-300 rounded p-2 text-sm"
//                 placeholder="Add a comment..."
//               ></textarea>
//               <div className="flex gap-3 items-center mt-2">
//                 <button className="bg-blue-600 text-white text-sm px-4 py-1 rounded hover:bg-blue-700">
//                   Save
//                 </button>
//                 <button className="text-sm text-gray-500">Cancel</button>
//               </div>
//               <p className="text-xs text-gray-400 mt-1">
//                 Pro tip: press <kbd className="font-semibold">M</kbd> to comment
//               </p>
//             </div>
//           </div>

//           {/* Previous comment */}
//           <div className="mt-6 flex gap-3">
//             <div className="w-8 h-8 rounded-full bg-green-600 text-white flex items-center justify-center text-sm font-bold">
//               QA
//             </div>
//             <div className="text-sm text-gray-800">
//               <p className="font-medium">Quality Assurance</p>
//               <p className="text-gray-500 text-xs">3 days ago</p>
//               <p className="mt-1">Please resolve the missing feature flag bug ASAP.</p>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Right Sidebar */}
//       <div className="w-[20%] border-l border-gray-200 p-4 bg-white">
//         {/* You can show related tasks, contributors, or project stats here */}
//         <p className="text-sm text-gray-500">Right Sidebar</p>
//       </div>
//     </div>
//     </div>
//   );
// };

// export default NotificationDetailModal;