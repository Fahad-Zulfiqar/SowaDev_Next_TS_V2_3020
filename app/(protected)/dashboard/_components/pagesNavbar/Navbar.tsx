"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

interface NavLink {
  title: string;
  url: string;
  isActive: boolean;
}

const Navbar:React.FC = () => {
  const pathname = usePathname();

  const isActive = (href:any) => href == pathname;
  const navLinks:NavLink[] = [
    { title: "Home", url: "/home", isActive: true },
    { title: "Projects", url: "/projects", isActive: false },
    { title: "Compaigns", url: "/compaigns", isActive: false },
    { title: "Documents", url: "documents", isActive: false },
    { title: "Follower", url: "follower", isActive: false },
    { title: "Activity", url: "activity", isActive: false },
  ];
  return (
    <nav className=" sticky">
      <ul className="flex pl-[0px] gap-5 pb-0 border-b-[1px]  border-t-0 items-center">
        {navLinks?.map((link, index) => (
          <div key={index}>
            <li
              className={`font-medium ${
                isActive(`/dashboard${link.url}`)
                  ? "border-b-[0.8px] text-sky-500 border-sky-500"
                  : ""
              } hover:bg-transparent hover:text-sky-500 2xl:text-sm lgdesktop:text-[16px] text-gray-40`}
              
            >
              <Link href={`/dashboard${link.url}`}>{link.title}</Link>
            </li>
          </div>
        ))}
      </ul>
    </nav>
  );
};

export default Navbar;
