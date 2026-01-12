"use client"
import { Fragment, useState } from "react"
import { Menu, Transition } from "@headlessui/react"
import { ChevronDownIcon } from "@heroicons/react/20/solid"
import { BsViewList } from "react-icons/bs"

function classNames(...classes) {
  return classes.filter(Boolean).join(" ")
}

export default function GridDropdown() {
  const [filterFields, setFilterFields] = useState([{ slect: "", text: "", nextCondition: "" }])

  // console.log("filter check", filterFields);
  const setCheck = (index, nextCondition) => {
    const lnth = filterFields.length - 1
    console.log("log lenth", lnth)
    console.log("log index", index)
    if (lnth === index) {
      setFilterFields((prev) => [...prev, { slect: "", text: "", nextCondition }])
      // console.log("filter check", filterFields);
    }
    if (index < filterFields.length) {
      let newFilterFields = [...filterFields]
      let num = index + 1
      newFilterFields[num] = {
        ...newFilterFields[num],
        nextCondition: nextCondition,
      }
      setFilterFields(newFilterFields)
    }
    // else if (index < filterFields.length) {
    //  let   num = index + 1
    //     filterFields[num].nextCondition = nextCondition;
    //   }
  }

  const handleChangeText = (index, e) => {
    console.log("handle chage text", index, e.target.value)
    let newFilterFields = [...filterFields]
    newFilterFields[index] = {
      ...newFilterFields[index],
      nextCondition: nextCondition,
    }
    setFilterFields(newFilterFields)
  }

  return (
    <Menu as="div" className="relative inline-block text-left">
      <div>
        <Menu.Button className="inline-flex w-full justify-center gap-x-1.5 rounded-md bg-white px-2 py-1 text-sm font-semibold text-gray-900 shadow-sm hover:bg-gray-50">
          <BsViewList className="text-[18px]" />
        </Menu.Button>
      </div>

      <Transition
        as={Fragment}
        enter="transition ease-out duration-100"
        enterFrom="transform opacity-0 scale-95"
        enterTo="transform opacity-100 scale-100"
        leave="transition ease-in duration-75"
        leaveFrom="transform opacity-100 scale-100"
        leaveTo="transform opacity-0 scale-95"
      >
        <Menu.Items className="mt- absolute right-0 z-10 w-56 origin-top-right rounded-md bg-white shadow-lg focus:outline-none">
          {filterFields.map((data, index) => {
            let num = index + 1

            return (
              <div key={index} className="py-1">
                <div>
                  <div className={classNames("block px-4 py-2 text-sm text-gray-700 hover:text-gray-900")}>
                    <div className="mb-4 w-full border-b pb-2">
                      <p>Filter</p>
                    </div>
                    <select className="mb-2 w-full rounded-sm border border-gray-200 outline-none" name="" id="">
                      {/* <option selected value="Contain">  Contain </option> */}
                      <option value="Contain"> Contain </option>
                      <option value="not Contain">not Contain</option>
                    </select>

                    <input
                      onChange={(e) => handleChangeText(index, e)}
                      className="w-full outline-none"
                      placeholder="Filter..."
                      type="text"
                    />
                    <div className="my-4 flex justify-center">
                      <div
                        onClick={() => setCheck(index, "or")}
                        className="mr-2 flex w-[70px] cursor-pointer overflow-hidden rounded-full border border-gray-300 text-center"
                      >
                        <div
                          className={`bg-green-300 ${
                            filterFields[num]?.nextCondition == "or" ? "px-[17px]" : "px-0"
                          } cursor-pointer rounded-l-full transition-all duration-700`}
                        ></div>
                        <p
                          className={`w-full text-center ${
                            filterFields[num]?.nextCondition == "or" ? "text-green-500" : ""
                          } font-semibold`}
                        >
                          Or
                        </p>
                      </div>
                      <div
                        onClick={() => setCheck(index, "and")}
                        className="mr-2 flex w-[70px] cursor-pointer overflow-hidden rounded-full border border-gray-300 text-center"
                      >
                        <div
                          className={`bg-green-300 ${
                            filterFields[num]?.nextCondition == "and" ? "px-[17px]" : "px-0"
                          } cursor-pointer rounded-l-full transition-all duration-700`}
                        ></div>
                        <p
                          className={`w-full text-center ${
                            filterFields[num]?.nextCondition == "and" ? "text-green-500" : ""
                          } font-semibold`}
                        >
                          And
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )
          })}
        </Menu.Items>
      </Transition>
    </Menu>
  )
}
