interface NavItem {
  title: string
  date: string
  letter: string
}

const data: NavItem[] = [
  {
    title: "Operation Apex",
    date: "20 Jan, 2024",
    letter: "A",
  },
  {
    title: "Project Nebula",
    date: "17 Feb, 2024",
    letter: "B",
  },
  {
    title: "Task Infinity",
    date: "18 Mar, 2024",
    letter: "C",
  },
  {
    title: "Quantum",
    date: "28 Feb, 2024",
    letter: "D",
  },
  {
    title: "Phoenix",
    date: "30 May, 2024",
    letter: "E",
  },
  {
    title: "Task Infinity",
    date: "10 Jun, 2024",
    letter: "F",
  },
  {
    title: "Unity Herber",
    date: "10 Aug, 2024",
    letter: "G",
  },
  {
    title: "Nexus",
    date: "25 Sep, 2024",
    letter: "H",
  },
]
const LeftNavbarContent:React.FC = () => {
  return (
    <div className="flex flex-col items-center gap-0 md:py-[9px] lg:gap-[2px] lg:px-[2px] lg:py-[11px] xl:gap-1 xl:px-[3px] xl:py-[13px] 2xl:gap-[6px] lgdesktop:gap-[8px]">
      {data?.map((item, index) => (
        <div
          className="flex w-[100%] cursor-pointer items-center rounded-[8px] p-[5px] hover:bg-sky-200 md:h-[40px] md:gap-3 lg:h-[45px] lg:gap-2 xl:h-[50px] xl:w-[80%] xl:gap-4 2xl:h-[67px] lgdesktop:h-[75px]"
          key={index}
        >
          <span className="2xl: flex h-[90%] w-[15%] items-center justify-center rounded-md bg-sky-500 text-white md:text-[12px] lg:w-[17%] lg:text-[16px] xl:w-[15%] xl:text-[18px] 2xl:text-[20px] lgdesktop:text-[22px]">
            {item?.letter}
          </span>
          <div className="flex h-full flex-col justify-around">
            <p className="m-0 font-semibold text-gray-700 md:text-[12px] lg:text-[16px] xl:text-[18px] 2xl:text-[20px] lgdesktop:text-[22px]">
              {item?.title}
            </p>
            <div className="text-xs text-gray-400 md:text-[8px] lg:text-[12px] xl:text-[14px] 2xl:text-[16px] lgdesktop:text-[18px]">
              {item?.date}
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}

export default LeftNavbarContent
