"use client"
import React, { useState, useRef, useEffect } from "react"
import useApiFetch from "../../../../customHook/useApiFetch"
import { ItemMaster, Inventory, Administration } from "../../pureComponents/constants/apiConstant"
import { ApiResponse } from "../../../../types/dashboard/ApiResponse"

const abbreviateWarehouseName = (name: string) => {
  const abbreviations: Record<string, string> = {
    north: "North WH",
    south: "South WH",
    east: "East WH",
    new: "New WH",
    testing: "Test WH",
  }

  const lowerName = name.toLowerCase()
  for (const [key, value] of Object.entries(abbreviations)) {
    if (lowerName.includes(key)) {
      return value
    }
  }
  return name
}

interface PurchaseInquiryProps {
  isOpen: boolean
  onClose: () => void
}

interface ProductItem {
  PAR_ID: string
  PAR_CODE: string
  DESCRIPTION: string
  OH_QUANTITY: number
  QTY_AVAILABLE: number
  PRICE: number
  UOM: string
  PART_BRAND_NAME: string
  CATEGORY: string
}

interface PartLotItem {
  location: string
  ohQuantity: number
  avlQuantity: number
  warehouse_desc: string
  warehouse_code: string
  lot_num: string
}

interface OrderTableProps {
  data: any[]
  type: string
}

const OrderTable: React.FC<OrderTableProps> = ({ data, type }) => {
  const formatDate = (dateString: string) => {
    if (!dateString) return "N/A"
    const date = new Date(dateString)
    return date.toLocaleDateString()
  }

  const getTotalQuantity = () => {
    return data.reduce((acc, item) => acc + (item.QUANTITY || item.OH_QUANTITY || 0), 0)
  }

  const getTitle = () => {
    switch (type) {
      case "purchaseOrders":
        return "Open Purchase Orders"
      case "salesOrders":
        return "Open Sales Orders"
      case "pickOrders":
        return "Pick Order"
      case "kitData":
        return "Kit #"
      case "transferIn":
        return "Transfer In"
      case "transferOut":
        return "Inventory"
      default:
        return ""
    }
  }

  const getGridColumns = () => {
    switch (type) {
      case "purchaseOrders":
        return "grid-cols-6"
      case "pickOrders":
        return "grid-cols-5"
      case "kitData":
        return "grid-cols-5"
      case "salesOrders":
        return "grid-cols-4"
      default:
        return "grid-cols-5"
    }
  }

  const truncateText = (text: string, maxLength: number) => {
    return text.length > maxLength ? `${text.substring(0, maxLength)}..` : text
  }

  return (
    <div className="relative h-[160px] border sm:px-2 sm:py-4">
      <span className="absolute -top-3 left-4 bg-white px-2 text-sm text-gray-600 md:left-28">
        {getTitle()} {data.length > 0 && `(${data.length})`}
      </span>
      <span className="absolute -top-3 right-4 bg-white px-2 text-center text-sm text-gray-600 md:right-40">
        Total qty ({getTotalQuantity()})
      </span>

      <div className="mt-3 h-[calc(100%-0.01rem)] w-full overflow-x-auto overflow-y-auto text-center md:mt-0">
        {data.length > 0 ? (
          <div className="w-full min-w-[600px]">
            {/* Header row */}
            <div className={`grid ${getGridColumns()} gap-2 border-b pb-0 text-center font-medium`}>
              <div>#</div>
              {type === "purchaseOrders" && (
                <>
                  <div className="">Supplier</div>
                  <div>Qty</div>
                  <div>Status</div>
                  <div>Date</div>
                  <div>ETA</div>
                </>
              )}
              {type === "salesOrders" && <div className="">Customer</div>}
              {type === "pickOrders" && (
                <>
                  <div>Sale #</div>
                  <div>Customer</div>
                </>
              )}
              {type === "kitData" && (
                <>
                  <div className="">Kit Name</div>
                  <div>OH Qty</div>
                  <div>AVL Qty</div>
                </>
              )}
              {(type === "transferIn" || type === "transferOut") && (
                <>
                  <div>From Whs</div>
                  <div>To Whs</div>
                </>
              )}
              {type !== "purchaseOrders" && type !== "kitData" && <div>Qty</div>}
              {type === "pickOrders" && <div>Status</div>}
              {type !== "pickOrders" && type !== "purchaseOrders" && <div>Date</div>}
            </div>

            {/* Data rows */}
            {data.map((item, index) => (
              <div key={index} className={`grid ${getGridColumns()} gap-2 py-2 text-center text-sm text-gray-500`}>
                <div className="cursor-pointer hover:underline">
                  {type === "purchaseOrders"
                    ? item.PO_NUMBER
                    : type === "salesOrders"
                      ? item.SALEORD_NUMBER
                      : type === "pickOrders"
                        ? item.PICKORD_NUMBER
                        : type === "kitData"
                          ? item.KIT_CODE
                          : item.TRANSFER_NUMBER}
                </div>

                {type === "purchaseOrders" && (
                  <>
                    <div className="">{item.SUPPLIER}</div>
                    <div>{item.QUANTITY}</div>
                    <div>{truncateText(item.CURENT_STATUS, 10)}</div>
                    <div>{formatDate(item.ORDER_DATE)}</div>
                    {/* pending for review, ETA date should be there...  */}
                    <div>{formatDate(item.ORDER_DATE)}</div>
                  </>
                )}
                {type === "salesOrders" && <div className="">{truncateText(item.CUSTOMER, 7)}</div>}
                {type === "pickOrders" && (
                  <>
                    <div>{item.SALEORD_NUMBER ?? "N/A"}</div>
                    <div>{truncateText(item.CUSTOMER, 7)}</div>
                  </>
                )}
                {type === "kitData" && (
                  <>
                    <div className="">{item.KIT_NAME}</div>
                    <div>{item.KIT_QTY_ONHAND}</div>
                    <div>{item.KIT_QTY_AVAILABLE}</div>
                  </>
                )}
                {(type === "transferIn" || type === "transferOut") && (
                  <>
                    <div>{item.WAREHOUSE_FROM}</div>
                    <div>{item.WAREHOUSE_TO}</div>
                  </>
                )}
                {type !== "purchaseOrders" && type !== "kitData" && <div>{item.QUANTITY || item.OH_QUANTITY}</div>}
                {type === "pickOrders" && <div>{item.CURENT_STATUS}</div>}
                {type !== "pickOrders" && type !== "purchaseOrders" && <div>{formatDate(item.ORDER_DATE)}</div>}
              </div>
            ))}
          </div>
        ) : (
          <div className="flex h-full items-center justify-center text-gray-500">No data available</div>
        )}
      </div>
    </div>
  )
}

const PurchaseInquiry: React.FC<PurchaseInquiryProps> = ({ isOpen, onClose }) => {
  const [selectedProduct, setSelectedProduct] = useState<ProductItem | null>(null)
  const [isDropdownOpen, setIsDropdownOpen] = useState<boolean>(false)
  const [searchTerm, setSearchTerm] = useState<string>("")
  const [products, setProducts] = useState<ProductItem[]>([])
  const [isLoading, setIsLoading] = useState<boolean>(false)
  const [error, setError] = useState<string | null>(null)
  const dropdownRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  const [partLotList, setPartLotList] = useState<Record<string, PartLotItem[]>>({})
  const [warehouseHeaders, setWarehouseHeaders] = useState<string[]>([])
  const [purchaseOrders, setPurchaseOrders] = useState<any[]>([])
  const [salesOrders, setSalesOrders] = useState<any[]>([])
  const [pickOrders, setPickOrders] = useState<any[]>([])
  const [kitData, setKitData] = useState<any[]>([])
  const [transferIn, setTransferIn] = useState<any[]>([])
  const [transferOut, setTransferOut] = useState<any[]>([])

  const token = typeof localStorage !== "undefined" ? localStorage.getItem("tokenSession") : null
  let [apiError, sendRequest] = useApiFetch()

  const [payload] = useState({
    data: {
      SEARCH: "",
      ACTIVE_FLAG: "Y",
      OFFSET: "+4:00",
      ORDER: "PAR_ID DESC",
      RNUM_FROM: 1,
      RNUM_TO: 25,
    },
    action: "ItemMaster",
    method: "GetPartsList",
    username: "admin",
    type: "rpc",
    tid: "144",
  })

  useEffect(() => {
    if (isOpen) {
      fetchProducts()
    }
  }, [isOpen, searchTerm])

  function handleProductResponse(data: ApiResponse) {
    if (data?.CODE === "SUCCESS") {
      setProducts(data?.Result?.Results || [])
    } else {
      // setError(data?.MESSAGE || "Failed to fetch products")
    }
    setIsLoading(false)
  }

  const fetchProducts = async () => {
    setIsLoading(true)
    setError(null)

    try {
      const updatedPayload = {
        ...payload,
        data: {
          ...payload.data,
          SEARCH: searchTerm,
        },
      }

      sendRequest(ItemMaster.GetPartsList, "POST", updatedPayload, handleProductResponse, token)
    } catch (err) {
      setError("An error occurred while fetching products")
      console.error("API Error:", err)
      setIsLoading(false)
    }
  }

  const getPartLotList = (partId: string) => {
    const payload = {
      data: {
        SEARCH: "",
        ORDER: "CODE ASC",
        RNUM_FROM: "1",
        RNUM_TO: "100",
        ACTIVE_FLAG: "Y",
        PAR_ID: partId,
      },
      action: "Administration",
      method: "GetPartLotALLList",
      username: "admin",
      type: "rpc",
      tid: "144",
    }

    sendRequest(
      Administration.GetPartLotALLList,
      "POST",
      payload,
      (data) => {
        if (data?.CODE === "SUCCESS") {
          const results = data.Result || []
          const lotData = results.map((part: any) => {
            const locationString = /\d/.test(part.RACK)
              ? `S${part.RACK}R${part.SHELF}B${part.BIN_NUMBER}`
              : `${part.RACK}${part.SHELF}${part.BIN_NUMBER}`

            return {
              location: locationString,
              ohQuantity: part.OH_QUANTITY || 0,
              avlQuantity: part.AVL_QUQNTITY || 0,
              warehouse_desc: part.WAREHOUSE_DESC || "N/A",
              warehouse_code: part.WAREHOUSE || "N/A",
              lot_num: part.LOT_NUMBER || "N/A",
            }
          })

          setPartLotList((prev) => ({
            ...prev,
            [partId]: lotData,
          }))

          const uniqueWarehouses: any = Array.from(new Set(lotData.map((item: PartLotItem) => item.warehouse_code)))
          setWarehouseHeaders(uniqueWarehouses)
        } else {
          setPartLotList((prev) => ({
            ...prev,
            [partId]: [],
          }))
        }
      },
      token
    )
  }

  const getPartInquiryList = (partId: string) => {
    const payload = {
      data: {
        OFFSET: "+5:00",
        WAR_ID: "",
        PAR_ID: partId,
        FROM_DATE: "",
        TO_DATE: "",
        ORDER: "",
        RNUM_FROM: "1",
        RNUM_TO: "100",
      },
      action: "InventoryWeb",
      method: "GetPartInquiryList",
      username: "admin",
      type: "rpc",
      tid: "144",
    }

    sendRequest(
      Inventory.GetPartInquiryList,
      "POST",
      payload,
      (data) => {
        if (data?.CODE === "SUCCESS") {
          const filteredData = data.Result?.Results || []
          const kitData = data.Result?.Table1 || []

          const purchaseOrdersData = filteredData.filter(
            (item: any) => item.PO_NUMBER && !item.SALEORD_ID && !item.TRANSFER_NUMBER
          )
          const salesOrdersData = filteredData.filter(
            (item: any) => item.SALEORD_ID && !item.PO_NUMBER && !item.TRANSFER_NUMBER
          )
          const pickOrdersData = filteredData.filter((item: any) => item.PICKORD_ID)
          const transferInData = filteredData.filter(
            (item: any) => item.TRANSFER_NUMBER && !item.PO_NUMBER && !item.SALEORD_ID
          )
          const transferOutData = filteredData.filter(
            (item: any) => item.TRANSFER_NUMBER && !item.PO_NUMBER && !item.SALEORD_ID
          )

          setPurchaseOrders(purchaseOrdersData)
          setSalesOrders(salesOrdersData)
          setPickOrders(pickOrdersData)
          setTransferIn(transferInData)
          setTransferOut(transferOutData)
          setKitData(kitData)
        }
      },
      token
    )
  }

  const getWarehousesList = () => {
    const payload = {
      data: {
        SEARCH: "",
        ORDER: "",
        RNUM_FROM: "1",
        RNUM_TO: "10",
        OFFSET: "",
        ACTIVE_FLAG: "Y",
      },
      action: "Administration",
      method: "GetWarehouse",
      username: "admin",
      type: "rpc",
      tid: "144",
    }

    sendRequest(
      Administration.GetWarehousesList,
      "POST",
      payload,
      (data) => {
        if (data?.CODE === "SUCCESS") {
          const filteredWarehouses = data.Result.filter((warehouse: any) => !warehouse.WAREHOUSE_CODE.startsWith("TW"))
          const warehouseHeaders = filteredWarehouses.map((warehouse: any) => warehouse.WAREHOUSE_CODE)
          setWarehouseHeaders(warehouseHeaders)
        }
      },
      token
    )
  }

  const filteredProducts = products.filter(
    (product) =>
      product.PAR_CODE.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.DESCRIPTION.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const toggleDropdown = () => {
    setIsDropdownOpen(!isDropdownOpen)
    if (!isDropdownOpen && inputRef.current) {
      inputRef.current.focus()
    }
  }

  const handleProductSelect = (product: ProductItem) => {
    setSelectedProduct(product)
    setSearchTerm(product.PAR_CODE)
    setIsDropdownOpen(false)
    getPartLotList(product.PAR_ID)
    getPartInquiryList(product.PAR_ID)
    getWarehousesList()
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(e.target.value)
    if (!isDropdownOpen) {
      setIsDropdownOpen(true)
    }
    if (e.target.value === "") {
      setSelectedProduct(null)
    }
  }

  const handleClickOutside = (event: MouseEvent) => {
    if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
      setIsDropdownOpen(false)
    }
  }

  useEffect(() => {
    document.addEventListener("mousedown", handleClickOutside)
    return () => {
      document.removeEventListener("mousedown", handleClickOutside)
    }
  }, [])

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 mx-auto flex h-auto w-[100%] items-center justify-center overflow-y-auto bg-opacity-50">
      <div className="h-full w-full max-w-full rounded-lg bg-white">
        <div className="flex h-16 w-full items-center justify-between border-b bg-white px-10">
          <h2 className="text-[28px] text-gray-700">Product Inquiry</h2>
          <button
            onClick={onClose}
            className="flex h-8 w-8 items-center justify-center rounded-md text-[30px] text-gray-500 hover:bg-gray-300"
          >
            &times;
          </button>
        </div>

        <div className="flex w-full flex-col py-2 lg:flex-row">
          <div
            className="relative flex w-full flex-row items-center justify-center px-10 lg:w-[50vw]"
            ref={dropdownRef}
          >
            <span className="mr-2 flex h-full items-center self-center">Part</span>

            <div className="relative inline-block w-full">
              <div className="flex items-center">
                <input
                  type="text"
                  ref={inputRef}
                  value={searchTerm}
                  onChange={handleInputChange}
                  onClick={toggleDropdown}
                  placeholder="Search or select..."
                  className="w-[300px] rounded-md border border-gray-500 p-2 outline-none md:w-full"
                />
                <button onClick={toggleDropdown} className="absolute right-2 top-2 text-gray-500">
                  {isDropdownOpen ? "▲" : "▼"}
                </button>
                {/* input dropdown only for tablet and web view */}
                {isDropdownOpen && (
                  <div className="absolute top-12 z-10 hidden max-h-60 w-full overflow-x-auto border border-gray-300 bg-white shadow-lg md:block md:w-full">
                    {isLoading ? (
                      <div className="p-4 text-center">Loading products...</div>
                    ) : error ? (
                      <div className="p-4 text-center">{error}</div>
                    ) : filteredProducts.length > 0 ? (
                      <div className="overflow-x-auto">
                        <table className="w-full">
                          <thead className="sticky top-0 bg-gray-200">
                            <tr>
                              <th className="p-2 text-left">SKU</th>
                              <th className="p-2 text-left">Name</th>
                              <th className="p-2 text-left">OH Qty</th>
                              <th className="p-2 text-left">Avi Qty</th>
                            </tr>
                          </thead>
                          <tbody>
                            {filteredProducts.map((product) => (
                              <tr
                                key={product.PAR_ID}
                                onClick={() => handleProductSelect(product)}
                                className="cursor-pointer hover:bg-gray-50"
                              >
                                <td className="p-2">{product.PAR_CODE}</td>
                                <td className="p-2">{product.PART_BRAND_NAME}</td>
                                <td className="p-2">{product.OH_QUANTITY}</td>
                                <td className="p-2">{product.QTY_AVAILABLE}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    ) : (
                      <div className="p-4 text-center text-gray-500">No products found</div>
                    )}
                  </div>
                )}
              </div>
            </div>
            {/* input dropdown only for mobile */}
            {isDropdownOpen && (
              <div className="absolute top-12 z-10 block max-h-60 w-full overflow-x-auto border border-gray-300 bg-white shadow-lg md:hidden md:w-[760px]">
                {isLoading ? (
                  <div className="p-4 text-center">Loading products...</div>
                ) : error ? (
                  <div className="p-4 text-center">{error}</div>
                ) : filteredProducts.length > 0 ? (
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead className="sticky top-0 bg-gray-200">
                        <tr>
                          <th className="p-2 text-left">SKU</th>
                          <th className="p-2 text-left">Name</th>
                          <th className="p-2 text-left">OH Qty</th>
                          <th className="p-2 text-left">Avi Qty</th>
                        </tr>
                      </thead>
                      <tbody>
                        {filteredProducts.map((product) => (
                          <tr
                            key={product.PAR_ID}
                            onClick={() => handleProductSelect(product)}
                            className="cursor-pointer hover:bg-gray-50"
                          >
                            <td className="p-2">{product.PAR_CODE}</td>
                            <td className="p-2">{product.DESCRIPTION}</td>
                            <td className="p-2">{product.OH_QUANTITY}</td>
                            <td className="p-2">{product.QTY_AVAILABLE}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                ) : (
                  <div className="p-4 text-center text-gray-500">No products found</div>
                )}
              </div>
            )}
          </div>

          <div className="w-full lg:w-[50vw]">
            {selectedProduct && (
              <div className="flex w-full flex-row items-center justify-center gap-6 py-4 text-center lg:justify-start">
                <p className="font-bold">Overall</p>{" "}
                <p>
                  {" "}
                  OH QTY <span className="font-bold underline">{selectedProduct?.OH_QUANTITY}</span>
                </p>{" "}
                <p>
                  AVL QTY <span className="font-bold underline">{selectedProduct?.QTY_AVAILABLE}</span>{" "}
                </p>
              </div>
            )}
          </div>
        </div>

        {selectedProduct && (
          <div className="flex w-full flex-col justify-center px-2 text-gray-800 lg:flex-row">
            <div className="flex w-full flex-row items-center justify-between gap-4 space-x-4 p-4 md:justify-center lg:w-[20%]">
              {/* First pair - Price and UOM */}
              <div className="flex flex-col gap-2 sm:gap-4">
                <span className="">
                  Price $ <u>{selectedProduct?.PRICE ?? "N/A"}</u>
                </span>
                <span className="">
                  UOM <u>{selectedProduct?.UOM ?? "N/A"}</u>
                </span>
              </div>

              {/* Second pair - Brand and Category */}
              <div className="flex flex-col gap-2 sm:gap-4">
                <span className="">
                  Brand <u>{selectedProduct?.PART_BRAND_NAME ?? "N/A"}</u>
                </span>
                <span className="">
                  Category <u>{selectedProduct?.CATEGORY ?? "N/A"}</u>
                </span>
              </div>
            </div>
            <div className="w-full lg:w-[80%]">
              {selectedProduct && warehouseHeaders.length > 0 && (
                <div className="w-full py-4 text-sm font-bold lg:px-6">
                  {/* <h3 className="mb-2 text-lg font-semibold">Warehouse Inventory</h3> */}
                  <table className="w-full border-collapse border border-gray-300">
                    <thead>
                      <tr className="bg-gray-100 lg:text-nowrap">
                        <th className="border border-gray-300 p-2"></th>
                        {warehouseHeaders.map((warehouse, index) => (
                          <th key={index} className="border border-gray-300 p-2">
                            {abbreviateWarehouseName(warehouse)}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td className="border border-gray-300 p-2 text-center font-semibold">OH</td>
                        {warehouseHeaders.map((warehouse, index) => {
                          const warehouseData =
                            partLotList[selectedProduct.PAR_ID]?.filter((item) => item.warehouse_code === warehouse) ||
                            []
                          const totalOH = warehouseData.reduce((sum, item) => sum + (item.ohQuantity || 0), 0)
                          return (
                            <td key={index} className="border border-gray-300 p-2 text-center">
                              {totalOH}
                            </td>
                          )
                        })}
                      </tr>
                      <tr>
                        <td className="border border-gray-300 p-2 text-center font-semibold">AVL</td>
                        {warehouseHeaders.map((warehouse, index) => {
                          const warehouseData =
                            partLotList[selectedProduct.PAR_ID]?.filter((item) => item.warehouse_code === warehouse) ||
                            []
                          const totalAVL = warehouseData.reduce((sum, item) => sum + (item.avlQuantity || 0), 0)
                          return (
                            <td key={index} className="border border-gray-300 p-2 text-center">
                              {totalAVL}
                            </td>
                          )
                        })}
                      </tr>
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        )}

        {/* <div className="mx-auto flex w-[96vw] flex-wrap items-center justify-center gap-6 bg-white py-10 md:justify-center  md:border lg:p-6 lg:py-20">
          <div className="w-full px-2 pb-10 md:w-full md:mx-auto lg:w-[45vw] lg:px-0 lg:pb-0">
            <OrderTable data={purchaseOrders} type="purchaseOrders" />
          </div>
          <div className="w-full px-2 pb-10 md:w-full md:mx-auto lg:w-[45vw] lg:px-0 lg:pb-0">
            <OrderTable data={salesOrders} type="salesOrders" />
          </div>
          <div className="w-full px-2 pb-10 md:w-full md:mx-auto lg:w-[45vw] lg:px-0 lg:pb-0">
            <OrderTable data={pickOrders} type="pickOrders" />
          </div>
          <div className="w-full px-2 pb-10 md:w-full md:mx-auto lg:w-[45vw] lg:px-0 lg:pb-0">
            <OrderTable data={kitData} type="kitData" />
          </div>
          <div className="w-full px-2 pb-10 md:w-full md:mx-auto lg:w-[45vw] lg:px-0 lg:pb-0">
            <OrderTable data={transferIn} type="transferIn" />
          </div>
          <div className="w-full px-2 pb-10 md:w-full md:mx-auto lg:w-[45vw] lg:px-0 lg:pb-0">
            <OrderTable data={transferOut} type="transferOut" />
          </div>
        </div> */}
        <div className="mx-auto flex w-[96vw] flex-wrap items-center justify-center gap-6 bg-white py-10 md:border lg:p-6 lg:py-10">
          <div className="w-full px-2 pb-10 md:w-full lg:w-[45vw] lg:px-0 lg:pb-0">
            <OrderTable data={purchaseOrders} type="purchaseOrders" />
          </div>
          <div className="w-full px-2 pb-10 md:w-full lg:w-[45vw] lg:px-0 lg:pb-0">
            <OrderTable data={salesOrders} type="salesOrders" />
          </div>
          <div className="w-full px-2 pb-10 md:w-full lg:w-[45vw] lg:px-0 lg:pb-0">
            <OrderTable data={pickOrders} type="pickOrders" />
          </div>
          <div className="w-full px-2 pb-10 md:w-full lg:w-[45vw] lg:px-0 lg:pb-0">
            <OrderTable data={kitData} type="kitData" />
          </div>
          <div className="w-full px-2 pb-10 md:w-full lg:w-[45vw] lg:px-0 lg:pb-0">
            <OrderTable data={transferIn} type="transferIn" />
          </div>
          <div className="w-full px-2 pb-10 md:w-full lg:w-[45vw] lg:px-0 lg:pb-0">
            <OrderTable data={transferOut} type="transferOut" />
          </div>
        </div>
      </div>
    </div>
  )
}

export default PurchaseInquiry
