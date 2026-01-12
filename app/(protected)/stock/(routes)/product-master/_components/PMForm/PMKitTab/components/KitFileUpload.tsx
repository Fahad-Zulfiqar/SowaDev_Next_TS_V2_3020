import React, { useState, useRef, useEffect, ChangeEvent } from "react";
import { RiAddCircleFill, RiArrowLeftDoubleFill, RiArrowRightDoubleFill } from "react-icons/ri";
import { RxCross1 } from "react-icons/rx";
import { useSelector, useDispatch } from "react-redux";
import useApiFetch from "../../../../../../../../../customHook/useApiFetch";
import { ItemMaster } from "../../../../../../../../../components/misc/pureComponents/constants/apiConstant";
import { deleteAttachment, setKitImagesData } from "../../../../redux/pmSlice";
import { RootState } from "../../../../../../../../../redux/store";

interface KitFileUploadProps {
  onUpload?: (files: File[]) => void;
}

const KitFileUpload: React.FC<KitFileUploadProps> = ({ onUpload }) => {
  const [files, setFiles] = useState<File[]>([]);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [base64Url, setBase64Url] = useState<string[]>([]);
  const [error, sendRequest] = useApiFetch();
  const dispatch = useDispatch();

  const token = typeof window !== "undefined" ? localStorage.getItem("tokenSession") : null;
  const imagesData = useSelector((state: RootState) => state.pmSlices.KitImagesData);
  const formIndex = useSelector((state: RootState) => state.pmSlices.kitFormIndex);

  const partAttachmentPayload = {
    data: {
      KIT_ID: formIndex?.KIT_ID?.toString(),
      SEARCH: "",
    },
    action: "ITEMMASTER",
    method: "GetPartAttachments",
    tid: "144",
    type: "rpc",
    username: "admin",
  };

  useEffect(() => {
    if (onUpload && files.length > 0) {
      onUpload(files);
    }
  }, [files, onUpload]);

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const fileList = Array.from(e.target.files || []);
    setFiles((prev) => [...prev, ...fileList]);
  };

  const handleDelete = (index: number) => {
    setFiles((prev) => prev.filter((_, i) => i !== index));
  };

  const handlePrev = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollLeft -= 200;
    }
  };

  const handleNext = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollLeft += 200;
    }
  };

  const handleGetPartAttachmentsData = (data: any) => {
    setBase64Url((prev) => [...prev, data?.Message]);
  };

  const handleGetPartAttachments = (data: any) => {
    if (data?.CODE === "SUCCESS") {
      dispatch(setKitImagesData(data?.Result));
    }
  };

  const handleDAFun = (data: any) => {
    if (data?.CODE === "SUCCESS") {
      sendRequest(ItemMaster.GetPartAttachments, "POST", partAttachmentPayload, handleGetPartAttachments, token);
    }
  };

  const handleDeleteAttachment = (file: any) => {
    const deleteAttachmentPayload = {
      data: {
        SOURCEORASEQ: file?.SOURCE_ORASEQ,
        ATTACH_NAME: file?.ATTACH_NAME,
      },
      action: "ITEMMASTER",
    };

    sendRequest(ItemMaster.DeleteAttachment, "POST", deleteAttachmentPayload, handleDAFun, token);
  };

  useEffect(() => {
    if (imagesData?.length > 0) {
      imagesData.forEach((item: any) => {
        const baseUrl = `${process.env.NEXT_PUBLIC_REACT_APP_API_BASE_URL}ITEMMASTER/GetAttachmentFile?ModuleName=KIT&AttachName=${item?.ATTACH_NAME}`;
        fetch(baseUrl, {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        })
          .then((response) => {
            if (!response.ok) throw new Error("Something went wrong");
            return response.json();
          })
          .then(handleGetPartAttachmentsData)
          .catch((err) => console.error(err));
      });
    }
  }, [imagesData]);

  return (
    <div className="relative w-[50%] tablet:w-[70%] desktop:w-[50%] overflow-hidden border pl-[150px] pr-[30px] h-[142px] border-customgreen rounded-[6px] m-[25px]">
      <div className="absolute left-[30px] top-1/2 -translate-y-1/2">
        <label htmlFor="file-upload" className="block cursor-pointer">
          <input id="file-upload" type="file" onChange={handleFileChange} multiple className="hidden" />
          <div className="flex items-center justify-center w-[112px] h-[112px] border-2 border-sky-400 rounded-md cursor-pointer">
            <RiAddCircleFill className="text-[25px] text-gray-400" />
          </div>
        </label>
      </div>
      <div className="absolute left-[2px] top-1/2 -translate-y-1/2">
        <button className="text-[24px] text-gray-400" onClick={handlePrev}>
          <RiArrowLeftDoubleFill />
        </button>
      </div>
      <div className="flex items-center p-[12px] pt-[14px] file-upload-scroll">
        {files.length > 0 && (
          <div className="relative flex-shrink-0 mr-2">
            <img
              src={URL.createObjectURL(files[0])}
              alt={`Preview ${files[0]?.name}`}
              className="w-[112px] h-[112px] object-cover border-2 border-sky-400 rounded-md cursor-pointer"
            />
            <button
              onClick={() => handleDelete(0)}
              className="absolute top-2 right-2 p-1 rounded-md text-white hover:bg-customGray focus:outline-none focus:ring"
            >
              <RxCross1 className="text-[12px] text-gray-400 hover:text-red-400" />
            </button>
          </div>
        )}

        <div
          ref={scrollContainerRef}
          className="flex gap-2 overflow-x-auto max-w-full custom-scrollbar-hidden"
        >
          {files.slice(1).map((item, idx) => (
            <div className="relative flex-shrink-0" key={idx}>
              <img
                src={URL.createObjectURL(item)}
                alt={`Preview ${item?.name}`}
                className="w-[112px] h-[112px] object-cover border-2 border-sky-400 rounded-md cursor-pointer"
              />
              <button
                onClick={() => handleDelete(idx + 1)}
                className="absolute top-2 right-2 p-1 rounded-md text-white hover:bg-customGray focus:outline-none focus:ring"
              >
                <RxCross1 className="text-[12px] text-gray-400 hover:text-red-400" />
              </button>
            </div>
          ))}

          {imagesData?.map((file: any, index: number) => (
            <div key={index} className="relative flex-shrink-0">
              <img
                src={`data:image/png;base64,${base64Url[index]}`}
                alt={`Preview`}
                className="w-[112px] h-[112px] object-cover border-2 border-sky-400 rounded-md cursor-pointer"
              />
              <button
                onClick={() => handleDeleteAttachment(file)}
                className="absolute top-2 right-2 p-1 rounded-md text-white hover:bg-customGray focus:outline-none focus:ring"
              >
                <RxCross1 className="text-[12px] text-gray-400 hover:text-red-400" />
              </button>
            </div>
          ))}
        </div>
      </div>
      <div className="absolute right-[2px] top-1/2 -translate-y-1/2">
        <button className="text-[24px] text-gray-400" onClick={handleNext}>
          <RiArrowRightDoubleFill />
        </button>
      </div>
    </div>
  );
};

export default KitFileUpload;



// import React, { useState, useRef, useEffect } from "react";
// import { IoMdAdd } from "react-icons/io";
// import {
//   RiAddCircleFill,
//   RiArrowLeftDoubleFill,
//   RiArrowRightDoubleFill,
// } from "react-icons/ri";
// import { RxCross1 } from "react-icons/rx";
// import { useSelector, useDispatch } from "react-redux";
// import useApiFetch from "../../../../../../../../../customHook/useApiFetch";
// import { ItemMaster } from "../../../../../../../../../components/misc/pureComponents/constants/apiConstant";
// import { deleteAttachment, setKitImagesData } from "../../../../redux/pmSlice";

// const KitFileUpload = ({ onUpload }) => {
//   const [files, setFiles] = useState([]);
//   const scrollContainerRef = useRef(null);
//   const [base64Url, setBase64Url] = useState([]);
//   let [error, sendRequest] = useApiFetch();
//   const dispatch = useDispatch();
//   const token =
//     typeof window !== "undefined" ? localStorage.getItem("tokenSession") : null;
//   const imagesData = useSelector((state) => state.pmSlices.KitImagesData);
//   const formIndex = useSelector((state) => state.pmSlices.kitFormIndex);

//   const partAttachmentPayload = {
//     data: {
//       KIT_ID: formIndex?.KIT_ID.toString(),
//       SEARCH: "",
//     },
//     action: "ITEMMASTER",
//     method: "GetPartAttachments",
//     tid: "144",
//     type: "rpc",
//     username: "admin",
//   };

//   useEffect(() => {
//     if (onUpload && files.length > 0) {
//       onUpload(files);
//     }
//   }, [files, onUpload]);

//   const handleFileChange = (e) => {
//     const fileList = Array.from(e.target.files);
//     setFiles([...files, ...fileList]);
//   };

//   const handleDelete = (index) => {
//     const newFiles = [...files];
//     newFiles.splice(index, 1);
//     setFiles(newFiles);
//   };

//   const handlePrev = () => {
//     scrollContainerRef.current.scrollLeft -= 200;
//   };

//   const handleNext = () => {
//     scrollContainerRef.current.scrollLeft += 200;
//   };

//   const handleGetPartAttachmentsData = (data) => {
//     setBase64Url((prev) => [...prev, data?.Message]);
//   };

//   const handleGetPartAttachments = (data) => {
//     if (data?.CODE === "SUCCESS") {
//       dispatch(setKitImagesData(data?.Result));
//     }
//   };

//   const handleDAFun = (data) => {
//     if (data?.CODE == "SUCCESS") {
//       sendRequest(
//         ItemMaster.GetPartAttachments,
//         "POST",
//         partAttachmentPayload,
//         handleGetPartAttachments,
//         token
//       );
//     }
//   };

//   const handleDeleteAttachment = (data) => {
//     const deleteAttachmentPayload = {
//       data: {
//         SOURCEORASEQ: data?.SOURCE_ORASEQ,
//         ATTACH_NAME: data?.ATTACH_NAME,
//       },
//       action: "ITEMMASTER",
//     };

//     if (data) {
//       sendRequest(
//         ItemMaster.DeleteAttachment,
//         "POST",
//         deleteAttachmentPayload,
//         handleDAFun,
//         token
//       );
//     }
//   };

//   useEffect(() => {
//     if (imagesData?.length > 0) {
//       imagesData?.forEach((item) => {
//         const baseUrl = `${process.env.NEXT_PUBLIC_REACT_APP_API_BASE_URL}ITEMMASTER/GetAttachmentFile?ModuleName=KIT&AttachName=${item?.ATTACH_NAME}`;
//         fetch(baseUrl, {
//           method: "GET",
//           body: null,

//           headers: {
//             "Content-Type": "application/json",
//             Authorization: `Bearer ${token}`,
//           },
//         })
//           .then((response) => {
//             if (!response.ok) {
//               throw new Error("Something went wrong");
//             }
//             return response.json();
//           })
//           .then((data) => {
//             handleGetPartAttachmentsData(data);
//           });
//       });
//     }
//   }, [imagesData]);

//   return (
//     <div className="relative w-[50%] tablet:w-[70%] desktop:w-[50%] overflow-hidden border pl-[150px] pr-[30px]  h-[142px] border-customgreen rounded-[6px] m-[25px]">
//       <div className="absolute left-[30px] top-1/2 -translate-y-1/2">
//         <label htmlFor="file-upload" className="block cursor-pointer">
//           <div className="">
//             <input
//               id="file-upload"
//               type="file"
//               onChange={handleFileChange}
//               multiple
//               className="hidden"
//             />
//             <div className="flex items-center justify-center w-[112px] h-[112px] border-2 border-sky-400 rounded-md cursor-pointer">
//               <RiAddCircleFill className="text-[25px] text-gray-400" />
//             </div>
//           </div>
//         </label>
//       </div>
//       <div className="absolute left-[2px] top-1/2 -translate-y-1/2">
//         <button className="text-[24px] text-gray-400" onClick={handlePrev}>
//           <RiArrowLeftDoubleFill />
//         </button>
//       </div>
//       <div className="flex items-center p-[12px] pt-[14px] file-upload-scroll">
//         {files.length > 0 && (
//           <div className="relative flex-shrink-0 mr-2">
//             <img
//               src={URL.createObjectURL(files[0])}
//               alt={`Preview ${files[0]?.name}`}
//               className="w-[112px] h-[112px] object-cover border-2 border-sky-400 rounded-md cursor-pointer"
//             />
//             <button
//               onClick={() => handleDelete(0)}
//               className="absolute top-2 right-2 p-1 rounded-md text-white hover:bg-customGray focus:outline-none focus:ring"
//             >
//               <RxCross1 className="text-[12px] text-gray-400 hover:text-red-400" />
//             </button>
//           </div>
//         )}

//         <div
//           ref={scrollContainerRef}
//           className="flex gap-2 overflow-x-auto max-w-full custom-scrollbar-hidden"
//         >
//           {files.slice(1).map((item, idx) => (
//             <div className="relative flex-shrink-0" key={idx}>
//               <img
//                 src={URL.createObjectURL(item)}
//                 alt={`Preview ${item?.name}`}
//                 className="w-[112px] h-[112px] object-cover border-2 border-sky-400 rounded-md cursor-pointer"
//               />
//               <button
//                 onClick={() => handleDelete(idx + 1)}
//                 className="absolute top-2 right-2 p-1 rounded-md text-white hover:bg-customGray focus:outline-none focus:ring"
//               >
//                 <RxCross1 className="text-[12px] text-gray-400 hover:text-red-400" />
//               </button>
//             </div>
//           ))}

//           {imagesData?.map((file, index) => (
//             <div key={index} className="relative flex-shrink-0">
//               <img
//                 src={`data:image/png;base64,${base64Url[index]}`}
//                 alt={`Preview`}
//                 className="w-[112px] h-[112px] object-cover border-2 border-sky-400 rounded-md cursor-pointer"
//               />
//               <button
//                 onClick={() => handleDeleteAttachment(file)}
//                 className="absolute top-2 right-2 p-1 rounded-md text-white hover:bg-customGray focus:outline-none focus:ring"
//               >
//                 <RxCross1 className="text-[12px] text-gray-400 hover:text-red-400" />
//               </button>
//             </div>
//           ))}
//         </div>
//       </div>
//       <div className="absolute right-[2px] top-1/2 -translate-y-1/2">
//         <button className="text-[24px] text-gray-400" onClick={handleNext}>
//           <RiArrowRightDoubleFill />
//         </button>
//       </div>
//     </div>
//   );
// };

// export default KitFileUpload;
