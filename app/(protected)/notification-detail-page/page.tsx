"use client";

import React, { useState } from "react";

const NotificationDetailPage = () => {
  const [comment, setComment] = useState("");

  return (
    <div className="w-full min-h-screen flex bg-gray-50">
      {/* Left Sidebar */}
      <div className="w-[20%] border-r border-gray-200 p-4 bg-white">
        {/* You can add filters, metadata, or links here */}
        <p className="text-sm text-gray-500">Left Sidebar</p>
      </div>

      {/* Center Content */}
      <div className="w-[60%] p-6 bg-white">
        <div className="text-sm text-gray-500 flex items-center gap-2">
          <span>Projects</span>
          <span>/</span>
          <span className="text-blue-600 font-semibold">EUT SOWA</span>
          <span>/</span>
          <span className="text-red-600 font-semibold">🐞 ES-77</span>
        </div>

        <h1 className="text-2xl font-bold mt-4 mb-2">
          @Zaid Fix Brand Issue ~ Cannot edit code, Feature flag missing
        </h1>

        <button className="bg-white text-sm border border-gray-300 rounded px-3 py-1 hover:bg-gray-100">
          + Add
        </button>

        {/* Description field */}
        <div className="mt-6">
          <label className="block text-sm font-medium mb-1">Description</label>
          <div className="border border-gray-300 rounded p-3 bg-white">
            <p className="text-gray-500">
              Pro tip: Type / to add tables, images, code blocks, and more.
            </p>
          </div>
          <div className="mt-2 text-sm text-gray-700">
            <strong>Environment</strong>
            <ol className="list-decimal ml-5 mt-1 space-y-1">
              <li>Code Field cannot be edit</li>
              <li>Feature Flag is missing to show brands at homepage</li>
              <li>Delete button should be positioned in center of image box preview or in below center</li>
            </ol>
          </div>
          <img
            src="/attachments/BRAND-2025.png"
            alt="Screenshot"
            className="mt-4 rounded border max-w-xl"
          />
          <p className="mt-1 text-sm text-gray-600">@BugSniperAli (Ali Hasnain)</p>
        </div>

        {/* Attachments */}
        <div className="mt-6">
          <h3 className="font-semibold text-sm mb-1">Attachments</h3>
          <img
            src="/attachments/BRAND-2025-thumb.png"
            alt="attachment preview"
            className="rounded border max-w-xs"
          />
        </div>

        {/* Confluence */}
        <div className="mt-6">
          <h3 className="font-semibold text-sm">Confluence content</h3>
          <div className="mt-1 text-sm border border-gray-200 rounded p-2 bg-gray-50">
            Known errors
          </div>
        </div>

        {/* Activity / Comments */}
        <div className="mt-6">
          <h3 className="font-semibold text-sm mb-2">Activity</h3>
          <div className="flex gap-3 text-sm border-b pb-2 mb-3">
            <button className="font-semibold border-b-2 border-blue-600">Comments</button>
            <button className="text-gray-500">History</button>
            <button className="text-gray-500">Work log</button>
          </div>

          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-full bg-blue-500 text-white flex items-center justify-center text-sm font-bold">
              V
            </div>
            <div className="flex-1">
              <textarea
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                className="w-full border border-gray-300 rounded p-2 text-sm"
                placeholder="Add a comment..."
              ></textarea>
              <div className="flex gap-3 items-center mt-2">
                <button className="bg-blue-600 text-white text-sm px-4 py-1 rounded hover:bg-blue-700">
                  Save
                </button>
                <button className="text-sm text-gray-500">Cancel</button>
              </div>
              <p className="text-xs text-gray-400 mt-1">
                Pro tip: press <kbd className="font-semibold">M</kbd> to comment
              </p>
            </div>
          </div>

          {/* Previous comment */}
          <div className="mt-6 flex gap-3">
            <div className="w-8 h-8 rounded-full bg-green-600 text-white flex items-center justify-center text-sm font-bold">
              QA
            </div>
            <div className="text-sm text-gray-800">
              <p className="font-medium">Quality Assurance</p>
              <p className="text-gray-500 text-xs">3 days ago</p>
              <p className="mt-1">Please resolve the missing feature flag bug ASAP.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Right Sidebar */}
      <div className="w-[20%] border-l border-gray-200 p-4 bg-white">
        {/* You can show related tasks, contributors, or project stats here */}
        <p className="text-sm text-gray-500">Right Sidebar</p>
      </div>
    </div>
  );
};

export default NotificationDetailPage;









// "use client";

// import React, { JSX, useState } from "react";
// import { FaTag } from "react-icons/fa";
// import { MdVisibility, MdFlag } from "react-icons/md";
// import { IoMdCheckbox } from "react-icons/io";
// import ReadToggle from "../../../components/notification/ReadToggle";
// // import ReadToggle from "";

// const NotificationCard = ({
//   name,
//   timestamp,
//   message,
//   description,
//   taskId,
//   status,
//   comment,
// }: {
//   name: string;
//   timestamp: string;
//   message: string;
//   description: string;
//   taskId: string;
//   status: string;
//   comment: string;
// }) => (
//   <div className="bg-white rounded-md p-4 shadow-sm border border-gray-200">
//     <div className="flex items-start gap-3">
//       <div className="flex-shrink-0 w-9 h-9 bg-green-600 text-white rounded-full flex items-center justify-center font-semibold text-sm">
//         QA
//       </div>
//       <div className="flex-1">
//         <div className="flex justify-between">
//           <p className="text-sm font-semibold text-gray-900">
//             {name} <span className="font-normal text-gray-500">{message}</span>
//           </p>
//           <span className="text-xs text-gray-400 whitespace-nowrap">{timestamp}</span>
//         </div>
//         <p className="text-sm text-gray-800 mt-1">{description}</p>
//         <div className="text-xs text-gray-500 mt-1">
//           {taskId} • <span className="text-gray-800 font-medium">{status}</span>
//         </div>
//         <div className="mt-3 p-2 bg-gray-100 rounded-md text-sm text-gray-800 border">
//           {comment}
//         </div>
//       </div>
//     </div>
//   </div>
// );

// export default function NotificationsPage(): JSX.Element {
//       const [isActive, setIsActive] = useState<boolean>(false)
//   return (
//     <div className="flex min-h-screen bg-gray-50">
//       {/* Sidebar */}
//       <aside className="w-[250px] border-r bg-white p-5">
//         <h2 className="text-2xl font-bold mb-6">Notifications</h2>

//         <nav className="space-y-2 text-sm">
//           <div className="flex items-center gap-2 font-medium text-blue-600 bg-blue-50 px-3 py-2 rounded">
//             <MdFlag className="text-lg" /> Direct
//           </div>
//           <div className="flex items-center gap-2 text-gray-700 px-3 py-2 hover:bg-gray-100 rounded cursor-pointer">
//             <MdVisibility className="text-lg" /> Watching
//           </div>

//           <div className="mt-6 text-xs text-gray-400 uppercase tracking-wide">Products</div>
//           <div className="flex items-center gap-2 font-medium text-blue-600 bg-blue-50 px-3 py-2 rounded">
//             <FaTag className="text-sm" /> All products
//           </div>
//           <div className="flex items-center gap-2 text-gray-700 px-3 py-2 hover:bg-gray-100 rounded cursor-pointer">
//             <FaTag className="text-sm" /> Jira
//           </div>
//           <div className="flex items-center gap-2 text-gray-700 px-3 py-2 hover:bg-gray-100 rounded cursor-pointer">
//             <FaTag className="text-sm" /> Confluence
//           </div>
//         </nav>
//       </aside>

//       {/* Main Content */}
//       <main className="flex-1 p-6">
//         <div className="flex justify-between items-center mb-4">
//           <h2 className="text-lg font-semibold tracking-tight">Latest</h2>
//           <div className="flex items-center gap-6 text-sm">
//             <button className="hover:underline">Mark all as read</button>
//             <div className="flex items-center gap-2">
//               <span>Only show unread</span>
//               {/* <button className="w-5 h-5 rounded-full border border-gray-400 flex items-center justify-center text-xs">×</button> */}
//               <ReadToggle isActive={isActive} toggleActive={() => setIsActive(!isActive)}/>
//             </div>
//           </div>
//         </div>

//         <div className="space-y-4">
//           <NotificationCard
//             name="Quality Assurance"
//             timestamp="2 days ago"
//             message="mentioned you in a comment"
//             description="@Zaid Fix Brand Issue ~ Cannot edit code, Feature flag missing"
//             taskId="ES-77"
//             status="In Progress"
//             comment="BugSniperAli: What's the status of this ticket? @V1"
//           />

//           <NotificationCard
//             name="Quality Assurance"
//             timestamp="2 days ago"
//             message="mentioned you in a comment"
//             description="@Akmal Problem in Channel Form. Save and Close button not working smoothly. Country spelling incorrect."
//             taskId="ES-35"
//             status="In Progress"
//             comment="BugSniperAli: Whats the status? @V1"
//           />

//           <NotificationCard
//             name="Quality Assurance"
//             timestamp="2 days ago"
//             message="mentioned you in a comment"
//             description="@Akmal save and close button is not working as expected in inventory form"
//             taskId="ES-31"
//             status="In Progress"
//             comment="BugSniperAli: What is the status? @V1"
//           />
//         </div>
//       </main>
//     </div>
//   );
// }
