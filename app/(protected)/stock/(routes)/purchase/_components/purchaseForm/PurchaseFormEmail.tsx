import React, { useEffect, useRef, useState } from "react"
import { RxCross1 } from "react-icons/rx"
import { IoIosArrowDown, IoIosRemoveCircleOutline, IoMdAdd } from "react-icons/io"
import { AiOutlineIssuesClose } from "react-icons/ai"
import { useSelector, useDispatch } from "react-redux"
import useApiFetch from "../../../../../../../customHook/useApiFetch"
import { setIssueStatus } from "../../redux/Purchase.slice"
import { RootState } from "../../../../../../../redux/store"

interface PurchaseFormEmailProps {
  setIsDrawer: (value: boolean) => void
  isDrawer: boolean
  handleSkipEmailIssuOrder: (val: any) => void
}

interface FileDetail {
  name: string
  base64: string
}

const PurchaseFormEmail: React.FC<PurchaseFormEmailProps> = ({ setIsDrawer, isDrawer, handleSkipEmailIssuOrder }) => {
  const [emailSubject, setEmailSubject] = useState<string>("")
  const [toEmail, setToEmail] = useState<string>("")
  const [fromEmail, setFromEmail] = useState<string>("")
  const [ccEmails, setCcEmails] = useState<string[]>([])
  const [emailBody, setEmailBody] = useState<string>("")
  const [selectedFiles, setSelectedFiles] = useState<File[]>([])
  const [fileDetails, setFileDetails] = useState<FileDetail[]>([])
  const tooltipRef = useRef<HTMLDivElement>(null)
  const [isOpen, setIsOpen] = useState<boolean>(false)
  const fileInputRef = useRef<HTMLInputElement>(null)
  const [error, sendRequest] = useApiFetch()
  const dispatch = useDispatch()

  const purchaseOrderDetails = useSelector((state: RootState) => state.PurchaseSlices.purchaseOrderDetails)

  const token = localStorage.getItem("tokenSession")

  const emailUrl = `${process.env.NEXT_PUBLIC_REACT_APP_API_BASE_URL}EmailEngine/SendEmailByPowerShell`

  const handleSubjectChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setEmailSubject(e.target.value)
  }

  const handleBodyChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setEmailBody(e.target.value)
  }

  // const handleFilesChange = () => {
  //   const files = Array.from(e.target.files)
  //   setSelectedFiles(files)
  // }

  const handleFilesChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    //pending for review
    if (e.target.files) {
      const files = Array.from(e.target.files)
      setSelectedFiles(files)
    }
  }

  const handleToEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setToEmail(e.target.value)
  }

  // const handleAttachmentClick = () => {
  //   fileInputRef.current.click()
  // }

  const handleAttachmentClick = () => {
    // pending for review
    if (fileInputRef.current) {
      fileInputRef.current.click()
    }
  }

  const removeAttachment = (index: number) => {
    setSelectedFiles(selectedFiles.filter((_, i) => i !== index))
  }

  const handleCcEmailChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const value = e.target.value
    const lastChar = value.charAt(value.length - 1)
    if (lastChar === "\n" && validateEmail(value.slice(0, -1))) {
      setCcEmails([...ccEmails, value.slice(0, -1)])
      e.target.value = ""
    }
  }

  // const handleInputKeyPress = (e) => {
  //   if (e.key === "Enter" && validateEmail(e.target.value)) {
  //     setCcEmails([...ccEmails, e.target.value])
  //     e.target.value = ""
  //   }
  // }

  const handleInputKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && validateEmail(e.currentTarget.value)) {
      setCcEmails([...ccEmails, e.currentTarget.value])
      e.currentTarget.value = ""
    }
  }

  const validateEmail = (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    return emailRegex.test(email)
  }

  const handleRemoveCcEmail = (index: number) => {
    setCcEmails(ccEmails.filter((_, i) => i !== index))
  }

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (tooltipRef.current && !tooltipRef.current.contains(event.target as Node)) {
        setIsOpen(false)
      }
    }

    if (isOpen) {
      document.addEventListener("click", handleClickOutside)
    } else {
      document.removeEventListener("click", handleClickOutside)
    }

    return () => {
      document.removeEventListener("click", handleClickOutside)
    }
  }, [isOpen])

  const getAllTaskPOrder = (data: any) => {
    if (data) {
      dispatch(setIssueStatus())
    }
  }

  // const readFileAsBase64 = (file) => {
  //   return new Promise((resolve, reject) => {
  //     const reader = new FileReader()
  //     reader.readAsDataURL(file)
  //     reader.onloadend = () => {
  //       const base64data = reader.result.split(",")[1]
  //       resolve(base64data)
  //     }
  //     reader.onerror = reject
  //   })
  // }

  const readFileAsBase64 = (file: File): Promise<string> => {
    return new Promise<string>((resolve, reject) => {
      const reader = new FileReader()
      reader.readAsDataURL(file)
      reader.onloadend = () => {
        if (typeof reader.result === "string") {
          const base64data = reader.result.split(",")[1]
          resolve(base64data)
        } else {
          reject(new Error("Failed to read file as base64"))
        }
      }
      reader.onerror = () => {
        reject(reader.error || new Error("Unknown error reading file"))
      }
    })
  }

  // const getFileDetails = async (selectedFiles) => {
  //   const fileDetails = []

  //   for (const file of selectedFiles) {
  //     const base64data = await readFileAsBase64(file)
  //     fileDetails.push({
  //       name: file.name,
  //       base64: base64data,
  //     })
  //   }

  //   return fileDetails
  // }

  const getFileDetails = async (files: File[]): Promise<FileDetail[]> => {
    const fileDetails: FileDetail[] = []

    try {
      for (const file of files) {
        const base64data = await readFileAsBase64(file)
        fileDetails.push({
          name: file.name,
          base64: base64data, // Now definitely a string
        })
      }
      return fileDetails
    } catch (error) {
      console.error("Error processing files:", error)
      return [] // Return empty array or handle error as needed
    }
  }

  useEffect(() => {
    const fileDetFun = async () => {
      const fileDetail = await getFileDetails(selectedFiles)
      setFileDetails(fileDetail)
    }
    fileDetFun()
  }, [selectedFiles])

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const payload = {
      data: {
        SOURCEOR: purchaseOrderDetails?.VEN_ID,
        EmailAddressFrom: fromEmail || purchaseOrderDetails?.EMAIL,
        EmailAddresses: purchaseOrderDetails?.EMAIL || "",
        subject: emailSubject || "",
        body: emailBody || "",
        mailAttachments: fileDetails?.map((file) => file.name).join(",") || "",
        isBodyHtml: true,
        USEID: "",
        EmailCC: ccEmails.join(",") || purchaseOrderDetails?.EMAIL,
        fileBase64: fileDetails?.map((file) => file.base64).join(",") || "",
      },
      action: "System",
      method: "SendEmailByPowerShell",
      username: "admin",
      type: "rpc",
      tid: "144",
    }

    // Send the request
    sendRequest(emailUrl, "POST", payload, getAllTaskPOrder, token)
  }

  return (
    <div className="relative flex h-full flex-col gap-[24px] overflow-auto bg-white">
      <form className="flex flex-col gap-[20px]" onSubmit={handleSubmit}>
        <div className="mt-4 flex justify-between gap-3">
          <div className="relative mb-4 items-center">
            <div className="mr-3 flex w-[120px] cursor-pointer justify-between rounded-md bg-[#0073EA] pl-3">
              <div className="flex grow items-center border-r border-r-gray-500 py-2 align-middle text-[14px] text-white">
                <button type="submit">Send Email</button>
              </div>
              <div className="flex cursor-pointer items-center px-2 text-white" onClick={() => setIsOpen(!isOpen)}>
                <IoIosArrowDown className="text-[18px]" />
              </div>
            </div>
            {isOpen && (
              <div
                ref={tooltipRef}
                className="absolute left-[60px] z-50 mt-2 w-[170px] rounded-[4px] border border-gray-300 bg-white shadow-lg"
              >
                <div className="flex flex-col items-center">
                  <div className="my-2 flex w-full cursor-pointer items-center gap-4 py-1 pl-2 text-customblack hover:bg-customLightGray">
                    <IoIosRemoveCircleOutline />
                    <span onClick={handleSkipEmailIssuOrder}>Skip Email</span>
                  </div>
                </div>
              </div>
            )}
          </div>
          <div className="mr-3">
            <input type="file" ref={fileInputRef} onChange={handleFilesChange} style={{ display: "none" }} />
            <button
              type="button"
              className="flex items-center rounded-[4px] border border-gray-400 px-[7px] py-[8px] text-[14px] text-customblack hover:bg-customGray"
              onClick={handleAttachmentClick}
            >
              <IoMdAdd className="mr-1 text-[20px]" />
              Add file
            </button>
          </div>
        </div>

        <div className="flex w-full items-start gap-[47px]">
          <span className="text-[14px]">To:</span>
          <input
            type="email"
            name="EmailAddresses"
            placeholder="Please Enter Email"
            value={toEmail || purchaseOrderDetails?.EMAIL}
            onChange={handleToEmailChange}
            className="mr-2 w-full border border-gray-300 bg-white px-2 py-2 text-[14px] outline-none"
          />
        </div>

        <div className="flex w-full items-start gap-[28px]">
          <span className="text-[14px]">Copy:</span>
          <div className="mr-2 flex w-full flex-wrap border border-gray-300 bg-white py-2">
            <div className="flex">
              {ccEmails?.map((email, index) => (
                <div key={index} className="flex items-center rounded-md bg-gray-200 px-2 text-gray-800">
                  <span>{email}</span>
                  <button type="button" className="ml-2" onClick={() => handleRemoveCcEmail(index)}>
                    <RxCross1 />
                  </button>
                </div>
              ))}
            </div>
            <input
              defaultValue={ccEmails.join(",") || purchaseOrderDetails?.EMAIL}
              type="email"
              name="EmailCC"
              // value={}
              placeholder="Enter email "
              onKeyPress={handleInputKeyPress}
              onChange={handleCcEmailChange}
              className="ml-1 mr-2 w-fit bg-white px-[6px] text-[14px] outline-none"
            />
          </div>
        </div>

        <div className="flex items-start gap-3">
          <span className="text-[14px]">Subject:</span>
          <input
            type="text"
            name="subject"
            value={emailSubject}
            onChange={handleSubjectChange}
            placeholder="Please Enter Subject"
            className="mr-2 w-full border border-gray-300 bg-white px-2 py-2 text-[14px] outline-none"
          />
        </div>

        <div className="flex items-start gap-[42px]">
          <span className="text-[14px]">File:</span>
          <div className="mr-2 flex w-full flex-wrap border border-gray-300 bg-white py-5">
            {selectedFiles.map((file, index) => (
              <div className="rounded-md bg-[#F5F7FB] px-4 py-2" key={index}>
                <div className="flex items-center justify-between">
                  <span className="truncate pr-3 text-xs font-normal text-[#07074D]">{file.name}</span>
                  <button className="text-[#07074D]" onClick={() => removeAttachment(index)}>
                    <RxCross1 />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="flex items-start gap-[30px]">
          <span className="text-[14px]">Body:</span>
          <textarea
            name="body"
            value={emailBody}
            onChange={handleBodyChange}
            placeholder="Please Enter Body"
            className="mr-2 h-28 w-full border border-gray-300 bg-white px-2 py-1 text-[14px] outline-none"
          />
        </div>
      </form>
    </div>
  )
}

export default PurchaseFormEmail
