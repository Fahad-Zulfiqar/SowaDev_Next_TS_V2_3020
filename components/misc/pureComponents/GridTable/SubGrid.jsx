"use client"
import React, { useEffect, useState, useRef } from "react"
import ModalOpen from "./ModalOpen"
import StatusCell from "./GridStatusCell"
import { TfiMoreAlt } from "react-icons/tfi"
import { useSelector } from "react-redux"
import GridDateCell from "./GridDateCell"

const SubGrid = ({
  dropDown,
  Subdata,
  head,
  setHead,
  addButton,
  obj,
  id,
  isSubChecked,
  handleSubCheckboxChange,
  tableColor,
  GriddFooterAdd,
  GridTitle,
}) => {
  // console.log("check get details for body", obj);

  const inputRef = useRef(null)

  const [cells, setCells] = useState(0)

  const [row, setRow] = useState()
  const [headTwo, setHeadTwo] = useState()
  const [inputValues, setInputValues] = useState({})
  const [totalWid, setTotalWid] = useState(0)
  const [activeEdit, setActiveEdit] = useState()
  const [draggedIndex, setDraggedIndex] = useState(null)
  const [rowList, setRowList] = useState(0)

  const focusFooter = useSelector((state) => state.PurchaseSlices.focusFooter)

  // console.log("cells sub", cells);
  useEffect(() => {
    setRowList(row?.length)
    // setRowData(row);
  }, [row])
  useEffect(() => {
    setCells(head?.length)

    setHeadTwo(head)
    const newTotalWid = head?.reduce((acc, data) => {
      // Check if data.Wid is a valid number
      const widValue = Number(data.Wid)
      if (!isNaN(widValue)) {
        return acc + widValue
      }
      return acc
    }, 0)

    setTotalWid(newTotalWid)
  }, [dropDown])
  useEffect(() => {
    setRow(Subdata)
  }, [Subdata])

  const handleKeyPress = (event) => {
    if (event.key === "Enter") {
      // Do something when Enter key is pressed
      const valuesCopy = { ...inputValues }

      // Push the copy into the 'row' array
      setRow((prevRow) => [...prevRow, valuesCopy])
      // console.log('Enter key pressed!');
      // console.log('Input value:', row);
    }
  }

  // Function to handle changes in input values
  const handleInputChange = (name, value) => {
    setInputValues((prevInputValues) => ({
      ...prevInputValues,
      [name]: value,
    }))
  }

  const dragItem = useRef()

  const handleDragStart = (index) => {
    if (index != 0) {
      setDraggedIndex(index)
      dragItem.current = index
    }
  }

  const handleDragOver = (index) => {
    if (index != 0) {
      if (draggedIndex !== null) {
        const items = [...head]
        const draggedItem = items[draggedIndex]
        items.splice(draggedIndex, 1)
        items.splice(index, 0, draggedItem)
        setHead(items)
        setDraggedIndex(index)
      }
    }
  }

  const handleDragEnd = () => {
    setDraggedIndex(null)
    dragItem.current = null
  }

  return (
    <div className="borde w-full rounded-lg">
      <div className={`w-full ${cells == 0 ? "hidden" : "block"} overflow-aut`}>
        <div
          style={{
            minWidth: `${totalWid}px`,
            display: "flex",
            justifyContent: "start",
          }}
          className={`rounded-tl-lg border-y`}
        >
          {/* <div className="flex bg-white left-[64px] sticky ">
            <div style={{backgroundColor:`${tableColor}`}} className="p-[2px]    "></div>
            <div className="border border-l-0 flex justify-center items-center px-[6px] ">
              <input
                onChange={() => handleSubCheckboxChange(-1, "all")}
                type="checkbox"
              />
            </div>
          </div> */}
          {head?.map((data, i) => (
            <div
              key={i}
              className={`flex ${data.title == "" && i == 0 ? "overflow-hidde" : i == 0 ? "size-full" : ""} ${
                data.hidden == true && i != 0 ? "overflow-hidden" : i != 0 ? "size-full" : ""
              } h-auto ${i == 0 && "sticky left-[64px]"} `}
            >
              {i == 0 && <div style={{ backgroundColor: `${tableColor}` }} className={`h-full p-[2px]`}></div>}
              {i == 0 && (
                <div className="flex items-center justify-center border border-l-0 px-[6px]">
                  <input onChange={() => handleSubCheckboxChange(-1, "all")} type="checkbox" />
                </div>
              )}
              <div
                style={{ minWidth: `${data.Wid}px` }}
                key={i}
                className={`group flex size-full h-auto items-center justify-center overflow-hidden border-x px-2 py-2 text-center text-[14px] text-gray-500 ${
                  i == 0 && "sticky left-[93px] bg-white"
                } `}
                draggable
                onDragStart={() => handleDragStart(i)}
                onDragOver={() => handleDragOver(i)}
                onDragEnd={handleDragEnd}
              >
                {data.title}
              </div>
            </div>
          ))}
        </div>

        <div className="">
          {/* <div
            style={{
              minWidth: `${totalWid}px`,
              display: "flex",
              justifyContent: "start",
            }}
            className={`  group hover:bg-gray-50 hover:shadow-lg bg-green-400  `}
          >
            {head?.map((data, i) => {
              return (
                <div
                  key={i}
                  className={` flex size-full ${
                    i == 0 && " left-[64px] sticky bg-white"
                  }  `}
                >
                  <div className="flex bg-white ">
                    {i == 0 && (
                      <div style={{backgroundColor:`${tableColor}`}} className="p-[2px] h-ful group-hover:bg-green-400   transition-colors "></div>
                    )}
                    {i == 0 && (
                      <div className="border border-l-0 flex justify-center items-center px-[6px] ">
                        <input type="checkbox" />
                      </div>
                    )}
                  </div>

                  <div
                    style={{ minWidth: `${data.Wid}px` }}
                    className={` flex size-full border px-2   `}
                  >
                    {cells == i + 1 ? (
                      <input
                        onKeyPress={handleKeyPress}
                        key={data.title}
                        type="text"
                        name={data.title}
                        value={inputValues[data.title] || ""}
                        onChange={(e) =>
                          handleInputChange(data.title, e.target.value)
                        }
                        className="w-full pl-2 py-1 text-[14px] "
                        placeholder={`${data.title}...`}
                      />
                    ) : (
                      <input
                        key={data.title}
                        type="text"
                        name={data.title}
                        value={inputValues[data.title] || ""}
                        onChange={(e) =>
                          handleInputChange(data.title, e.target.value)
                        }
                        className="w-full pl-2 py-1 text-[14px]  "
                        placeholder={`${data.title}...`}
                      />
                    )}
                  </div>
                </div>
              );
            })}
          </div> */}
          {row?.map((rowData, rowI) => {
            const overLapVal = rowList - rowI
            return (
              <div key={rowI} className="w-full border-x border-l-0 hover:bg-gray-50 hover:shadow-lg">
                <div
                  style={{
                    minWidth: `${totalWid}px`,
                    display: "flex",
                    justifyContent: "start",
                  }}
                  className={` `}
                >
                  {head?.map((header, headerIndex) => {
                    const editActive = () => {
                      if (header.edit == true) {
                        const data = { title: header.slector, rowIndex: rowI }

                        setActiveEdit(data)
                      }
                    }
                    if (rowI == activeEdit?.rowIndex && activeEdit?.title == header.slector) {
                      console.log("subgrid")
                    }

                    return (
                      <div
                        key={headerIndex}
                        style={{
                          zIndex: headerIndex === 0 ? (Number.isNaN(overLapVal) ? 1 : overLapVal) : undefined,
                        }}
                        className={`flex size-full h-auto ${headerIndex == 0 && "sticky left-[64px] bg-white"} `}
                      >
                        {headerIndex == 0 && (
                          <div style={{ backgroundColor: `${tableColor}` }} className="h-full p-[2px]"></div>
                        )}
                        {headerIndex == 0 && (
                          <div className="flex items-center justify-center border border-l-0 px-[6px]">
                            <input
                              onChange={() => handleSubCheckboxChange(rowI, rowData)}
                              checked={isSubChecked && isSubChecked(rowI, rowData)}
                              type="checkbox"
                              className="cursor-pointer"
                            />
                          </div>
                        )}

                        {header.status ? (
                          <div style={{ minWidth: `${header.Wid}px` }} className="flex h-full w-full border">
                            <StatusCell StatusData={rowData[header.slector]} />
                          </div>
                        ) : header.date ? (
                          <div
                            style={{ minWidth: `${header.Wid}px` }}
                            className="flex h-full w-full border border-l-0 border-t-0 border-[#d0d4e4]"
                          >
                            <GridDateCell data={rowData[header.slector]} />
                          </div>
                        ) : header.customComp && headerIndex != 0 ? (
                          <div
                            onDoubleClick={editActive}
                            style={{ minWidth: `${header.Wid}px` }}
                            className="flex h-full w-full border"
                          >
                            {" "}
                            {header.slector === activeEdit?.title && rowI === activeEdit?.rowIndex ? (
                              <input
                                placeholder={rowData[header.slector]}
                                className="w-full text-[14px] text-gray-500"
                                type="text"
                              />
                            ) : (
                              <header.customComp
                                data={rowData[header.slector]}
                                rowData={rowData}
                                id={id}
                                obj={obj}
                                index={rowI}
                              />
                            )}{" "}
                          </div>
                        ) : (
                          <div
                            onDoubleClick={editActive}
                            style={{ minWidth: `${header.Wid}px` }}
                            className={`flex h-full w-full justify-center border px-2 py-1 text-gray-500`}
                          >
                            {header.slector === activeEdit?.title && rowI === activeEdit?.rowIndex ? (
                              <input
                                placeholder={rowData[header.slector]}
                                className="w-full text-[14px] text-gray-500"
                                type="text"
                              />
                            ) : header.customComp && headerIndex == 0 ? (
                              <div className="flex h-full w-full">
                                {" "}
                                <header.customComp
                                  data={rowData[header.slector]}
                                  rowData={rowData}
                                  index={rowI}
                                  id={id}
                                  obj={obj}
                                  child={true}
                                />{" "}
                              </div>
                            ) : (
                              <p className="line-clamp-1 py-1 text-[14px]">{rowData[header.slector]}</p>
                            )}
                          </div>
                        )}
                      </div>
                    )
                  })}
                </div>
              </div>
            )
          })}
        </div>

        {/* add product */}

        <div
          style={{
            minWidth: `${totalWid}px`,
            display: "flex",
            justifyContent: "start",
          }}
          className={`border bg-white ${addButton == true ? "block" : "hidden"} w-full border-r border-r-[#d0d4e4]`}
        >
          <div className="sticky left-[64px] z-[60] flex">
            {/* <div
                  className={` ${
                    addButton == true ? "flex" : "hidden"
                  }  px-[10px]   justify-center bg-green-400  items-center `}
                >
                  <span className="bg-transparent p-1 rounded-md">
                    <TfiMoreAlt className="text-[14px] text-transparent" />
                  </span>
                </div> */}
            <div
              className={`w-full ${
                addButton == true ? "flex" : "hidden"
              } group rounded-bl-md border border-b-0 border-[#d0d4e4] ${
                focusFooter.set == true && focusFooter.checkTitle == GridTitle ? "bg-[#cce5ff]" : ""
              } `}
            >
              <div className={`flex w-[305px]`}>
                <div
                  style={{ backgroundColor: `${tableColor}` }}
                  className={`h-full p-[2px] ${
                    focusFooter.set == true && focusFooter.checkTitle == GridTitle ? "" : "opacity-50"
                  } `}
                ></div>

                <div className="flex items-center justify-center border border-y-0 border-l-0 border-[#d0d4e4] px-[6px]">
                  <input type="checkbox" />
                </div>

                <div
                  // style={{ minWidth: `${data.Wid}px` }}
                  // key={i}
                  className={`text- center group flex size-full h-auto items-center justify-center py-[1px] text-[14px] leading-[20px] text-customblack`}
                >
                  {/* {i == 0 ? <div className='border-r-2 flex justify-center items-center px-[6px] h-full'><input type="checkbox" /></div> : ""} */}

                  {addButton ? (
                    <div className="w-full px-2 leading-[20px] text-customblack">
                      {GriddFooterAdd ? <GriddFooterAdd title={GridTitle} id={id} /> : ""}
                    </div>
                  ) : (
                    ""
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* add product */}

        <div
          style={{
            minWidth: `${totalWid}px`,
            display: "flex",
            justifyContent: "start",
          }}
          className={`bg-white`}
        >
          <div
            className={`h-[40px] w-full rounded-bl-xl rounded-br-xl border border-b-0 border-t-0 border-[#d0d4e4] ${
              addButton == false ? "" : "border-t-0"
            } flex border-l-0 bg-white`}
          >
            {head?.map((data, i) => {
              return (
                <div
                  key={i}
                  className={` ${data.title == "" && i == 0 ? "overflow-hidde" : i == 0 ? "size-full" : ""} ${
                    data.hidden == true && i != 0 ? "overflow-hidden" : i != 0 ? "size-full" : ""
                  } flex border-t border-t-[#d0d4e4]`}
                >
                  {i == 0 && <div className={`h-full bg-transparent p-[2px]`}></div>}
                  {i == 0 && (
                    <div className="items- center flex justify-center border border-l-0 border-white pl-[6px] pr-[9px] text-white">
                      p
                    </div>
                  )}
                  <div
                    style={{ minWidth: `${data.Wid}px` }}
                    key={i}
                    className={`group ${
                      i != 0 && "border border-r-0 border-t-0 border-[#d0d4e4]"
                    } ${i == 1 && "rounded-bl-lg"} ${
                      data.slector == "TOTAL_COST" || data.slector == "PO_CURRENT_STATUS" || data.date
                        ? "border-x border-x-[#d0d4e4]"
                        : ""
                    } ${data.b ? "border-l-0 border-x-[#d0d4e4]" : ""} ${
                      data.title == "" || data.hidden == true ? "hidden" : "flex"
                    } items- center size-full h-auto justify-center text-center text-[14px] leading-[20px] text-customblack`}
                  >
                    {data.tottal && data.TComp ? (
                      <div className="size-full border-x border-x-[#d0d4e4]">
                        <data.TComp />
                      </div>
                    ) : data.tottal ? (
                      <p className="w-full py-1">$ 0.00</p>
                    ) : (
                      ""
                    )}
                    {data.Status ? (
                      <div className="w-full">
                        <div className="flex cursor-pointer p-2">
                          <div className="w-[30%] bg-yellow-400 text-yellow-400">-</div>
                          <div className="w-[20%] bg-orange-400 text-orange-400">-</div>

                          <div className="w-2/4 bg-green-400 text-green-400">-</div>
                        </div>
                      </div>
                    ) : (
                      ""
                    )}

                    {data.date ? (
                      <div className="w-full p-2">
                        <div className="m-auto flex w-full max-w-[170px] items-center justify-center rounded-full bg-blue-400 py-[1px] text-[13px] leading-[22px] text-white">
                          <p>2 jan</p>
                          <p className="px-[2px]">-</p>

                          <p>15 jan</p>
                        </div>
                      </div>
                    ) : (
                      ""
                    )}
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}

export default SubGrid
