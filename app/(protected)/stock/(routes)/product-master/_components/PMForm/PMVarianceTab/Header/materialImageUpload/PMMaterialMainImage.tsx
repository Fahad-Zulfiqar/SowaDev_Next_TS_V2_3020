import React, { useEffect, useState, ChangeEvent } from "react";
import { GrAttachment } from "react-icons/gr";

interface PMMaterialMainImageProps {
  index: number;
  onUpload: (payload: {
    data: FormData;
    urls: string[];
    index: number;
    type: string;
  }) => void;
  name: string;
  filePath: any;
  type: string;
}

const PMMaterialMainImage: React.FC<PMMaterialMainImageProps> = ({
  index,
  onUpload,
  name,
  filePath,
  type,
}) => {
  const [files, setFiles] = useState<string[]>([]);

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files) return;

    const selectedFiles = e.target.files;
    const data = new FormData();
    const urls: string[] = [];

    data.append("AttachNumber", "1");
    data.append("DistType", "Part");
    data.append("SeqNumber", "001");
    data.append("SourceOraSeq", "");
    data.append("AttachID", "");
    data.append("GenericJson", "");
    data.append("Description", "Test");
    data.append("PAR_ID", "");
    data.append("USERNAME", "admin");

    for (let i = 0; i < selectedFiles.length; i++) {
      const file = selectedFiles[i];
      urls.push(URL.createObjectURL(file));
      data.append(name, file);
    }

    onUpload({ data, urls, index, type });
  };

  useEffect(() => {
    setFiles(filePath);
  }, [filePath]);

  return (
    <div className="flex bg-white px-2 py-2 items-center gap-2">
      <GrAttachment className="text-[18px] text-customblack" />
      <label
        htmlFor={`material-${index}`}
        className="filesLabel items-center cursor-pointer text-[14px] text-customblack"
      >
        Add File
      </label>
      <input
        type="file"
        id={`material-${index}`}
        name={`material-${index}`}
        style={{ display: "none" }}
        onChange={handleFileChange}
        multiple
        accept="image/*"
      />
    </div>
  );
};

export default PMMaterialMainImage;




// import React, { useEffect, useState } from "react";
// import { GrAttachment } from "react-icons/gr";

// const PMMaterialMainImage = ({ index, onUpload, name, filePath, type }) => {
//   const [files, setFiles] = useState([]);

//   //   const getTempFileData = (data) => {
//   //     //    setSelectedFiles(data?.FileNames);
//   //   };
//   const handleFileChange = (e) => {
//     if (!e.target.files) {
//       return;
//     }
//     let files = e.target.files;

//     const data = new FormData();
//     let urls = [];

//     // let SourceOraSeqv = "";

//     data.append("AttachNumber", "1");
//     data.append("DistType", "Part");
//     data.append("SeqNumber", "001");
//     data.append("SourceOraSeq", "");
//     data.append("AttachID", "");
//     data.append("GenericJson", "");
//     data.append("Description", "Test");
//     data.append("PAR_ID", "");
//     data.append("USERNAME", "admin");

//     for (let i = 0; i < files.length; i++) {
//       urls.push(URL.createObjectURL(files[i]));
//       data.append(name, files[i]);
//     }

//     onUpload({ data, urls, index, type });
//   };
//   useEffect(() => {
//     setFiles(filePath);
//   }, [filePath]);

//   return (
//     <div className="flex bg-white px-2 py-2 items-center gap-2">
//       <GrAttachment className="text-[18px] text-customblack" />
//       <label
//         htmlFor={`material-${index}`}
//         className="filesLabel items-center cursor-pointer text-[14px] text-customblack"
//       >
//         Add File
//       </label>
//       <input
//         type="file"
//         id={`material-${index}`}
//         name={`material-${index}`}
//         style={{ display: "none" }}
//         onChange={handleFileChange}
//         multiple
//         accept="image/*"
//       />
//     </div>
//   );
// };

// export default PMMaterialMainImage;
