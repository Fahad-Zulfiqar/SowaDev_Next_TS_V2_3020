import React, { useState, useEffect } from "react"
import { IoIosSearch } from "react-icons/io"

const GridTabHide = ({ Value, handleHidden, defaultVal }) => {
  const [foc, setFoc] = useState(false)
  const [fHead, setFHead] = useState([])
  const [head, setHead] = useState([])
  //   console.log('check hidden head' , head);

  const setFilter = (e) => {
    const fil = Value.filter((data) => data.title.toLowerCase().includes(e.target.value.toLowerCase()))
    setFHead(fil)
    // console.log('check out filter', e.target.value, fil);
  }
  useEffect(() => {
    setFHead(Value)
    setHead(Value)
  }, [Value])

  const EditHead = (i) => {
    const newHead = [...head] // Create a copy of the state array
    newHead[i] = { ...newHead[i], hidden: !newHead[i].hidden } // Update the specific item's 'hidden' property
    setHead(newHead) // Update the state with the new array
    // handleHidden(head)
  }

  useEffect(() => {
    if (head != Value && head.length > 0) {
      handleHidden(head)
    }
  }, [head])

  const handleTitle = (index, cat) => {
    // if (cat == true) {
    //     head[check].def = true;
    //     head[check].title = hData;
    //   } else if (cat == false) {
    //     head[check].def = false;
    //     head[check].title =
    //     defaultVal[check].title;
    //   }

    if (cat == false) {
      head[check].def = false
      head[check].title = defaultVal[check].title
    }
  }

  const setTitleR = (index, titleP) => {
    const check = Value.findIndex((data) => data.title == titleP)

    const newHead = [...head] // Create a copy of the state array
    newHead[check] = { ...newHead[check], title: defaultVal[check].title, def: false }
    setHead(newHead)
    console.log("check hidden head check", check)
  }
  return (
    <div>
      <div className="flex items-center justify-between">
        <p className="text-[16px] font-medium leading-[22px] text-[#323338]">Display columns</p>
        <button className="rounded-md border border-[#d0d4e4] px-3 py-1 text-[#d0d4e4]">Save to this view</button>
      </div>
      <div
        className={`flex w-full border ${foc == true ? "border-[#007f9b]" : "border-[#323338]"} mt-5 items-center rounded-md px-3 py-2 text-[#323338]`}
      >
        <input
          onChange={setFilter}
          onFocus={() => setFoc(true)}
          onBlur={() => setFoc(false)}
          placeholder="Find columns text-[14px] to show/hide"
          className="grow outline-none"
          type="text"
        />
        <IoIosSearch />
      </div>
      <div className="mt-5">
        <p className="mb-5 text-[14px] text-gray-400">Item columns</p>
        {fHead?.map((data, i) => {
          return (
            <div key={i} className="my-2 flex justify-between">
              <div className="flex">
                <input
                  onClick={() => EditHead(i)}
                  className="cursor-pointer accent-[#007f9b]"
                  checked={data?.hidden == true ? true : false}
                  onChange={() => {}}

                  type="checkbox"
                />
                <p className="ml-3 text-[14px] text-customblack">{data?.title}</p>
              </div>
              <span
                //  onClick={()=>dispatch(setHeadReduxT({index : i , cat : false}))}
                onClick={() => setTitleR(i, data.title)}
                className={` ${data?.def == true ? "block" : "hidden"} rounded-sm px-2 py-[2px] text-[12px] text-gray-400 hover:bg-customHover`}
              >
                default
              </span>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default GridTabHide
