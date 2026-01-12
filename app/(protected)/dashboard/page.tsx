"use client"
import Card from "./_components/dashboardUiComp/cards/Card"
import Catagory from "./_components/dashboardUiComp/catagories/Catagory"
import Navbar from "./_components/dashboardUiComp/pagesNavbar/Navbar"
import LeftNavbarContent from "./_components/dashboardUiComp/leftNavbarContent/LeftNavbarContent"
import ProductList from "./_components/dashboardUiComp/productList/ProductList"
import RightSideContent from "./_components/dashboardUiComp/rightSideContent/RightSideContent"
import Header from "./_components/header/Header"
import useApiFetch from "../../../customHook/useApiFetch"
import { useDispatch } from "react-redux"
import { useEffect } from "react"
import {
  Administration,
  DashboardApi,
  Purchase,
  Sales,
} from "../../../components/misc/pureComponents/constants/apiConstant"
import { setDashboardPurgroTotal, setPurchaseList, setSalesList, setSalesReturnList } from "./redux/dashboardSlice.js"
import { DashboardPurchaseGroupPayload } from "../../../types/dashboard/DashboardPurchaseGroupPayload"
import { PurchaseOrderPayload } from "../../../types/dashboard/PurchaseOrderPayload"
import { SalesOrderPayload } from "../../../types/dashboard/SalesOrderPayload"
import { SalesOrderReturnPayload } from "../../../types/dashboard/SalesOrderReturnPayload"
import { SendHttpRequestProps } from "../../../types/dashboard/SendHttpRequestProps"
import { DashboardProps } from "../../../types/dashboard/DashboardProps"

const 
Dashboard: React.FC<DashboardProps> = () => {
  const [error, sendRequest] = useApiFetch()
  // const [error, sendRequest]: [string | null, (props: SendHttpRequestProps) => void] = useApiFetch();

  const dispatch = useDispatch()
  // const token = typeof window !== "undefined" ? localStorage.getItem("tokenSession") : null

  const payloadDashboardPurgro: DashboardPurchaseGroupPayload = {
    data: {
      SEARCH: "",
      ORDER: "",
      RNUM_FROM: "1",
      RNUM_TO: "1000",
      OFFSET: "",
      ACTIVE_FLAG: "",
    },
    action: "InventoryWeb",
    method: "GetPurchaseGroupList",
    username: "admin",
    type: "rpc",
    tid: "144",
  }

  const payloadPurchaseOList: PurchaseOrderPayload = {
    data: {
      SEARCH: "",
      VOID_FLAG: "N",
      FINZ_FLAG: "N",
      OFFSET: "+04:00",
      ORDER: "PO_NUMBER DESC",
      RNUM_FROM: "1",
      RNUM_TO: "1000",
      ACTIVE_FLAG: "Y",
    },
    action: "InventoryWeb",
    method: "GetPurchaseOrderList",
    type: "rpc",
    tid: "144",
  }

  const payloadSalesOList: SalesOrderPayload = {
    data: {
      FINZ_FLAG: "N",
      LOC_ID: "",
      OFFSET: "",
      ORDER: "",
      RNUM_FROM: "1",
      RNUM_TO: "1000",
      SEARCH: "",
      VOID_FLAG: "N",
    },
    method: "GetSaleOrder",
    tid: "144",
    type: "rpc",
    action: "InventoryWeb",
  }

  const payloadSalesORetList: SalesOrderReturnPayload = {
    data: {
      FINZ_FLAG: "N",
      LOC_ID: "",
      OFFSET: "",
      ORDER: "",
      RNUM_FROM: "1",
      RNUM_TO: "1000",
      SEARCH: "",
      VOID_FLAG: "N",
    },
    method: "GetSaleOrderReturnList",
    tid: "144",
    type: "rpc",
    action: "InventoryWeb",
  }

  const handleDashPurgro = (data: any) => {
    dispatch(setDashboardPurgroTotal(data.Result))
  }
  const handlePurchaseList = (data: any) => {
    dispatch(setPurchaseList(data.Result.Results))
  }
  const handleSalesList = (data: any) => {
    dispatch(setSalesList(data.Result.Results))
  }
  const handleSalesReturnList = (data: any) => {
    dispatch(setSalesReturnList(data.Result.Results))
  }

  // useEffect(() => {
  //   if (token) {
  //     sendRequest(Administration.GetPurchaseGroupList, "POST", payloadDashboardPurgro, handleDashPurgro, token)

  //     sendRequest(Purchase.GetPurchaseOrderList, "POST", payloadPurchaseOList, handlePurchaseList, token)

  //     sendRequest(Sales.GetSaleOrderList, "POST", payloadSalesOList, handleSalesList, token)

  //     sendRequest(Sales.GetSaleOrderReturnList, "POST", payloadSalesORetList, handleSalesReturnList, token)
  //   }
  // }, [token])

  return (
    <>
      <div className="flex min-h-full flex-col">
        <header className="bg-White shrink-0"><Header /></header>

        {/* 3 column wrapper */}
        <div className="w-full grow lg:flex xl:px-2">
          {/* Left sidebar & main wrapper */}

          <div className="flex-1 xl:flex">
            <div className="xl:border- b-0 border-b border-gray-200 py-6 pl-6 xl:w-64 xl:shrink-0 xl:border-r">
              {/* Left column area */}
              <LeftNavbarContent />
            </div>

            <div className="px-4 py-6 sm:px-6 lg:pl-8 xl:flex-1 xl:pl-6">
              {/* Main area */}
              <Card />
              <div className="px-0">
                <Catagory />
                <ProductList />
              </div>
            </div>
          </div>

          <div className="shrink-0 border-t border-gray-200 py-6 lg:min-w-[280px] lg:max-w-[300px] lg:border-t-0">
            {/* Right column area */}
            <RightSideContent />
          </div>
        </div>
      </div>
    </>
  )
}

export default Dashboard
