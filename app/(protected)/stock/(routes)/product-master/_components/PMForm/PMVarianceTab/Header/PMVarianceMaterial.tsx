import { SetStateAction, ChangeEvent, useEffect, useState } from "react";
import { IoIosArrowUp, IoIosArrowDown } from "react-icons/io";
import { MdDelete } from "react-icons/md";
import UseInput from "../../../../../../../../../components/misc/pureComponents/textinput/InputHook";
import PMMaterialMainImage from "./materialImageUpload/PMMaterialMainImage";
import PMMaterialImage from "./materialImageUpload/PMMaterialImage";
import { useSelector } from "react-redux";
import { ItemMaster } from "../../../../../../../../../components/misc/pureComponents/constants/apiConstant";
import { RootState } from "../../../../../../../../../redux/store";

interface MaterialRow {
  pvId: string;
  name: string;
  imagePreview: string;
  mainImagePreview: string;
  price: string;
  active: string ;
}

interface PMVarianceMaterialProps {
  setMaterials: (rows: MaterialRow[]) => void;
}

const PMVarianceMaterial: React.FC<PMVarianceMaterialProps> = ({ setMaterials }) => {
  const [isHeader, setIsHeader] = useState(true);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [activeFlavors, setActiveFlavors] = useState<MaterialRow[]>([]);
  const [inactiveFlavors, setInactiveFlavors] = useState<MaterialRow[]>([]);
  const [thumbPath, setThumbPath] = useState<string[]>([]);
  const imageBaseURL =
    process.env.NEXT_PUBLIC_REACT_APP_CDN_PATH + "nasdev/ATTACHMENTS/PART/";
  const token =
    typeof window !== "undefined" ? localStorage.getItem("tokenSession") : null;
  const variances = useSelector((state:RootState) => state.pmSlices.editFormVariance);
  useEffect(() => {
    const flavors = variances
      .filter((item: { CODE: string; }) => item?.CODE === "material")
      .map((item: { PV_ID: any; NAME: any; IMAGE: any; IMAGE_MAIN: any; PRICE: any; ACTIVE_FLAG: any; }) => ({
        pvId: item?.PV_ID,
        name: item?.NAME,
        imagePreview: item?.IMAGE,
        mainImagePreview: item?.IMAGE_MAIN,
        price: item?.PRICE,
        active: item?.ACTIVE_FLAG,
      }));
    setMaterials(flavors);
    setActiveFlavors(flavors.filter((item: { active: string; }) => item.active === "Y"));
    setInactiveFlavors(flavors.filter((item: { active: string; }) => item.active === "N"));
  }, [variances]);

  useEffect(() => {
    setMaterials([...activeFlavors, ...inactiveFlavors]);
  }, [activeFlavors, inactiveFlavors]);

  const handleImageClick = (imagePreview: SetStateAction<string | null>) => {
    setSelectedImage(imagePreview);
  };

  const handleAddRow = () => {
    setActiveFlavors([
      ...activeFlavors,
      {
        pvId: "",
        name: "",
        imagePreview: "",
        mainImagePreview: "",
        price: "",
        active: "Y",
      },
    ]);
  };

  const handleDeleteRow = (Index: number) => {
    // const deletedFlavor = activeFlavors.find((_, index) => index === Index);
    // setInactiveFlavors([
    //   ...inactiveFlavors,
    //   { ...deletedFlavor, active: "N" },
    // ]);
    // setActiveFlavors(activeFlavors.filter((_, index) => index !== Index));
    const deletedFlavor = activeFlavors.find((_, index) => index === Index);

if (deletedFlavor && deletedFlavor.pvId) {
  const material: MaterialRow = {
    pvId: deletedFlavor.pvId,
    name: deletedFlavor.name ?? "",
    imagePreview: deletedFlavor.imagePreview ?? "",
    mainImagePreview: deletedFlavor.mainImagePreview ?? "",
    price: deletedFlavor.price ?? "",
    active: "N",
  };
  setInactiveFlavors([...inactiveFlavors, material]);
}
  };
  const handleFileChange = (payload: { data: any; type: string; index: number; }) => {
    fetch(ItemMaster.PostAttachmentFile, {
      method: "POST",
      body: payload.data,

      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
      .then((response) => {
        if (!response.ok) {
          throw new Error("Something went wrong");
        }
        return response.json();
      })
      .then((res:any) => {
        if (res?.FileName) {
          let actFlavors: ((prevState: MaterialRow[]) => MaterialRow[]) | { imagePreview: any; pvId: string; name: string; mainImagePreview: string; price: string; active: string; }[] = [];
          if (payload.type === "imagePreview") {
            actFlavors = activeFlavors.map((item, index) =>
              index === payload.index
                ? {
                    ...item,
                    imagePreview: res?.FileName,
                    // console.log("filename",res?.File)
                  }
                : item
            );
          }

          setActiveFlavors(actFlavors);
        } else {
          console.log(res);
        }
      });
  };
  const handleMainImage = (payload: { data: any; type: string; index: number; }) => {
    fetch(ItemMaster.PostAttachmentFile, {
      method: "POST",
      body: payload.data,

      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
      .then((response) => {
        if (!response.ok) {
          throw new Error("Something went wrong");
        }
        return response.json();
      })
      .then((res:any) => {
        if (res?.FileName) {
          let actFlavors: ((prevState: MaterialRow[]) => MaterialRow[]) | { mainImagePreview: any; pvId: string; name: string; imagePreview: string; price: string; active: string; }[] = [];
          if (payload.type === "mainImagePreview") {
            actFlavors = activeFlavors.map((item, index) =>
              index === payload.index
                ? {
                    ...item,
                    mainImagePreview: res?.FileName,
                    // console.log("filename",res?.File)
                  }
                : item
            );
          }

          setActiveFlavors(actFlavors);
        } else {
          console.log(res);
        }
      });
  };
  const handleNameChange = (type: string, e: ChangeEvent<HTMLInputElement>, index: number) => {
    const value = e?.target?.value;

    setActiveFlavors((prevRows) =>
      prevRows.map((item, ind) => {
        if (ind === index) {
          if (type === "name") {
            return { ...item, name: value };
          }
          if (type === "price") {
            return { ...item, price: value };
          }
        }
        return item;
      })
    );
  };

  return (
    <div>
      <div className="mb-8">
        <div className="ml-[35px] my-4">
          <button
            className="poppins flex gap-2 text-[16px] leading-[27px] font-medium items-center"
            style={{ color: "#4ade80" }}
            onClick={() => setIsHeader(!isHeader)}
          >
            {isHeader ? (
              <IoIosArrowUp
                className="text-[15px] leading-[27px] font-medium"
                style={{ color: "#4ade80" }}
              />
            ) : (
              <IoIosArrowDown
                className="text-[15px] leading-[27px] font-medium"
                style={{ color: "#4ade80" }}
              />
            )}
            Material
          </button>
        </div>
        {isHeader && (
          <div className="w-fit h-full mx-10 bg-[#E1EFF2] rounded-[6px] border-customgreen border py-20 px-20">
            <div className="grid grid-cols-[1240px_auto]">
              <div className="">
                <div className="grid grid-cols-[346px_150px_142px_150px_142px_190px] mb-4">
                  <label
                    className="p-[8px] font-[500] text-[18px]"
                    htmlFor="code"
                  >
                    Material
                  </label>
                  <label
                    className="p-[8px] font-[500] text-[18px]"
                    htmlFor="code"
                  >
                    Image
                  </label>
                  <label
                    className="p-[8px] font-[500] text-[18px]"
                    htmlFor="code"
                  >
                    Preview
                  </label>
                  <label
                    className="p-[8px] font-[500] text-[18px]"
                    htmlFor="code"
                  >
                    Image
                  </label>
                  <label
                    className="p-[8px] font-[500] text-[18px]"
                    htmlFor="code"
                  >
                    Preview
                  </label>
                  <label
                    className="p-[8px] font-[500] text-[18px]"
                    htmlFor="code"
                  >
                    Price
                  </label>
                </div>

                {activeFlavors.map((row, index) => (
                  <div
                    key={`material-${index}`}
                    className="grid grid-cols-[340px_135px_142px_135px_142px_175px_auto] gap-2 items-center mb-6"
                  >
                    <UseInput
                      type="text"
                      placeholder="Material Name"
                      value={row.name}
                      onChange={(e) => handleNameChange("name", e, index)}
                    />
                    <PMMaterialMainImage
                      name="Part"
                      onUpload={handleMainImage}
                      index={index}
                      type="mainImagePreview"
                      filePath={
                        thumbPath
                          ? thumbPath
                          : "https://via.placeholder.com/1000x200"
                      }
                    />
                    <div className="h-[40px] w-[80px] border border-customblack items-center p-1 ml-3">
                      {row.mainImagePreview && (
                        <img
                          src={imageBaseURL + row?.mainImagePreview}
                          alt="Preview"
                          className="w-full h-full cursor-pointer"
                          onClick={() =>
                            handleImageClick(
                              imageBaseURL + row?.mainImagePreview
                            )
                          }
                        />
                      )}
                    </div>
                    <PMMaterialImage
                      name="Part"
                      onUpload={handleFileChange}
                      index={index}
                      type="imagePreview"
                      filePath={
                        thumbPath
                          ? thumbPath
                          : "https://via.placeholder.com/1000x200"
                      }
                    />

                    <div className="h-[40px] w-[80px] border border-customblack items-center p-1 ml-3">
                      {row.imagePreview && (
                        <img
                          src={imageBaseURL + row?.imagePreview}
                          alt="Preview"
                          className="w-full h-full cursor-pointer"
                          onClick={() =>
                            handleImageClick(imageBaseURL + row?.imagePreview)
                          }
                        />
                      )}
                    </div>

                    <UseInput
                      type="number"
                      placeholder="Price"
                      value={row.price}
                      onChange={(e) => handleNameChange("price", e, index)}
                    />

                    <button
                      className="ml-4"
                      onClick={() => handleDeleteRow(index)}
                    >
                      <MdDelete className="text-[18px] text-customblack hover:text-red-400" />
                    </button>
                  </div>
                ))}

                <div className="flex-col mt-2 text-customblack">
                  <span onClick={handleAddRow} className="hover:text-blue-400">
                    + Add
                  </span>
                </div>
              </div>
              <div className="">
                <div className="h-[16rem] w-[16rem] mt-[30px] bg-white flex items-center justify-center p-2 relative border border-customgreen ">
                  {selectedImage ? (
                    <img
                      src={selectedImage}
                      alt="Selected Preview"
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <p className="text-gray-500 text-center">Preview</p>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default PMVarianceMaterial;





// import { useEffect, useRef, useState } from "react";
// import { IoIosArrowUp, IoIosArrowDown } from "react-icons/io";
// import { MdDelete } from "react-icons/md";
// import UseInput from "../../../../../../../../../components/misc/pureComponents/textinput/InputHook";
// import { GrAttachment } from "react-icons/gr";
// import PMMaterialMainImage from "./materialImageUpload/PMMaterialMainImage";
// import PMMaterialImage from "./materialImageUpload/PMMaterialImage";
// import { useSelector } from "react-redux";
// import { ItemMaster } from "../../../../../../../../../components/misc/pureComponents/constants/apiConstant";

// const PMVarianceMaterial = ({ setMaterials }) => {
//   const [isHeader, setIsHeader] = useState(true);
//   const [selectedImage, setSelectedImage] = useState(null);
//   const [activeFlavors, setActiveFlavors] = useState([]);
//   const [inactiveFlavors, setInactiveFlavors] = useState([]);
//   const [thumbPath, setThumbPath] = useState([]);
//   const imageBaseURL =
//     process.env.NEXT_PUBLIC_REACT_APP_CDN_PATH + "nasdev/ATTACHMENTS/PART/";
//   const token =
//     typeof window !== "undefined" ? localStorage.getItem("tokenSession") : null;
//   const variances = useSelector((state) => state.pmSlices.editFormVariance);
//   useEffect(() => {
//     const flavors = variances
//       .filter((item) => item?.CODE === "material")
//       .map((item) => ({
//         pvId: item?.PV_ID,
//         name: item?.NAME,
//         imagePreview: item?.IMAGE,
//         mainImagePreview: item?.IMAGE_MAIN,
//         price: item?.PRICE,
//         active: item?.ACTIVE_FLAG,
//       }));
//     setMaterials(flavors);
//     setActiveFlavors(flavors.filter((item) => item.active === "Y"));
//     setInactiveFlavors(flavors.filter((item) => item.active === "N"));
//   }, [variances]);

//   useEffect(() => {
//     setMaterials([...activeFlavors, ...inactiveFlavors]);
//   }, [activeFlavors, inactiveFlavors]);

//   const handleImageClick = (imagePreview) => {
//     setSelectedImage(imagePreview);
//   };

//   const handleAddRow = () => {
//     setActiveFlavors([
//       ...activeFlavors,
//       {
//         pvId: "",
//         name: "",
//         imagePreview: "",
//         mainImagePreview: "",
//         price: "",
//         ACTIVE_FLAG: "Y",
//       },
//     ]);
//   };

//   const handleDeleteRow = (Index) => {
//     const deletedFlavor = activeFlavors.find((_, index) => index === Index);
//     setInactiveFlavors([
//       ...inactiveFlavors,
//       { ...deletedFlavor, ACTIVE_FLAG: "N" },
//     ]);
//     setActiveFlavors(activeFlavors.filter((_, index) => index !== Index));
//   };
//   const handleFileChange = (payload) => {
//     fetch(ItemMaster.PostAttachmentFile, {
//       method: "POST",
//       body: payload.data,

//       headers: {
//         Authorization: `Bearer ${token}`,
//       },
//     })
//       .then((response) => {
//         if (!response.ok) {
//           throw new Error("Something went wrong");
//         }
//         return response.json();
//       })
//       .then((res) => {
//         if (res?.FileName) {
//           let actFlavors = [];
//           if (payload.type === "imagePreview") {
//             actFlavors = activeFlavors.map((item, index) =>
//               index === payload.index
//                 ? {
//                     ...item,
//                     imagePreview: res?.FileName,
//                     // console.log("filename",res?.File)
//                   }
//                 : item
//             );
//           }

//           setActiveFlavors(actFlavors);
//         } else {
//           console.log(res);
//         }
//       });
//   };
//   const handleMainImage = (payload) => {
//     fetch(ItemMaster.PostAttachmentFile, {
//       method: "POST",
//       body: payload.data,

//       headers: {
//         Authorization: `Bearer ${token}`,
//       },
//     })
//       .then((response) => {
//         if (!response.ok) {
//           throw new Error("Something went wrong");
//         }
//         return response.json();
//       })
//       .then((res) => {
//         if (res?.FileName) {
//           let actFlavors = [];
//           if (payload.type === "mainImagePreview") {
//             actFlavors = activeFlavors.map((item, index) =>
//               index === payload.index
//                 ? {
//                     ...item,
//                     mainImagePreview: res?.FileName,
//                     // console.log("filename",res?.File)
//                   }
//                 : item
//             );
//           }

//           setActiveFlavors(actFlavors);
//         } else {
//           console.log(res);
//         }
//       });
//   };
//   const handleNameChange = (type, e, index) => {
//     const value = e?.target?.value;

//     setActiveFlavors((prevRows) =>
//       prevRows.map((item, ind) => {
//         if (ind === index) {
//           if (type === "name") {
//             return { ...item, name: value };
//           }
//           if (type === "price") {
//             return { ...item, price: value };
//           }
//         }
//         return item;
//       })
//     );
//   };

//   return (
//     <div>
//       <div className="mb-8">
//         <div className="ml-[35px] my-4">
//           <button
//             className="poppins flex gap-2 text-[16px] leading-[27px] font-medium items-center"
//             style={{ color: "#4ade80" }}
//             onClick={() => setIsHeader(!isHeader)}
//           >
//             {isHeader ? (
//               <IoIosArrowUp
//                 className="text-[15px] leading-[27px] font-medium"
//                 style={{ color: "#4ade80" }}
//               />
//             ) : (
//               <IoIosArrowDown
//                 className="text-[15px] leading-[27px] font-medium"
//                 style={{ color: "#4ade80" }}
//               />
//             )}
//             Material
//           </button>
//         </div>
//         {isHeader && (
//           <div className="w-fit h-full mx-10 bg-[#E1EFF2] rounded-[6px] border-customgreen border py-20 px-20">
//             <div className="grid grid-cols-[1240px_auto]">
//               <div className="">
//                 <div className="grid grid-cols-[346px_150px_142px_150px_142px_190px] mb-4">
//                   <label
//                     className="p-[8px] font-[500] text-[18px]"
//                     htmlFor="code"
//                   >
//                     Material
//                   </label>
//                   <label
//                     className="p-[8px] font-[500] text-[18px]"
//                     htmlFor="code"
//                   >
//                     Image
//                   </label>
//                   <label
//                     className="p-[8px] font-[500] text-[18px]"
//                     htmlFor="code"
//                   >
//                     Preview
//                   </label>
//                   <label
//                     className="p-[8px] font-[500] text-[18px]"
//                     htmlFor="code"
//                   >
//                     Image
//                   </label>
//                   <label
//                     className="p-[8px] font-[500] text-[18px]"
//                     htmlFor="code"
//                   >
//                     Preview
//                   </label>
//                   <label
//                     className="p-[8px] font-[500] text-[18px]"
//                     htmlFor="code"
//                   >
//                     Price
//                   </label>
//                 </div>

//                 {activeFlavors.map((row, index) => (
//                   <div
//                     key={`material-${index}`}
//                     className="grid grid-cols-[340px_135px_142px_135px_142px_175px_auto] gap-2 items-center mb-6"
//                   >
//                     <UseInput
//                       type="text"
//                       placeholder="Material Name"
//                       value={row.name}
//                       onChange={(e) => handleNameChange("name", e, index)}
//                     />
//                     <PMMaterialMainImage
//                       name="Part"
//                       onUpload={handleMainImage}
//                       index={index}
//                       type="mainImagePreview"
//                       filePath={
//                         thumbPath
//                           ? thumbPath
//                           : "https://via.placeholder.com/1000x200"
//                       }
//                     />
//                     <div className="h-[40px] w-[80px] border border-customblack items-center p-1 ml-3">
//                       {row.mainImagePreview && (
//                         <img
//                           src={imageBaseURL + row?.mainImagePreview}
//                           alt="Preview"
//                           className="w-full h-full cursor-pointer"
//                           onClick={() =>
//                             handleImageClick(
//                               imageBaseURL + row?.mainImagePreview
//                             )
//                           }
//                         />
//                       )}
//                     </div>
//                     <PMMaterialImage
//                       name="Part"
//                       onUpload={handleFileChange}
//                       index={index}
//                       type="imagePreview"
//                       filePath={
//                         thumbPath
//                           ? thumbPath
//                           : "https://via.placeholder.com/1000x200"
//                       }
//                     />

//                     <div className="h-[40px] w-[80px] border border-customblack items-center p-1 ml-3">
//                       {row.imagePreview && (
//                         <img
//                           src={imageBaseURL + row?.imagePreview}
//                           alt="Preview"
//                           className="w-full h-full cursor-pointer"
//                           onClick={() =>
//                             handleImageClick(imageBaseURL + row?.imagePreview)
//                           }
//                         />
//                       )}
//                     </div>

//                     <UseInput
//                       type="number"
//                       placeholder="Price"
//                       value={row.price}
//                       onChange={(e) => handleNameChange("price", e, index)}
//                     />

//                     <button
//                       className="ml-4"
//                       onClick={() => handleDeleteRow(index)}
//                     >
//                       <MdDelete className="text-[18px] text-customblack hover:text-red-400" />
//                     </button>
//                   </div>
//                 ))}

//                 <div className="flex-col mt-2 text-customblack">
//                   <span onClick={handleAddRow} className="hover:text-blue-400">
//                     + Add
//                   </span>
//                 </div>
//               </div>
//               <div className="">
//                 <div className="h-[16rem] w-[16rem] mt-[30px] bg-white flex items-center justify-center p-2 relative border border-customgreen ">
//                   {selectedImage ? (
//                     <img
//                       src={selectedImage}
//                       alt="Selected Preview"
//                       className="w-full h-full object-cover"
//                     />
//                   ) : (
//                     <p className="text-gray-500 text-center">Preview</p>
//                   )}
//                 </div>
//               </div>
//             </div>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// export default PMVarianceMaterial;
