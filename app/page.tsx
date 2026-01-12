// "use client"
import React, { useEffect, useState } from "react"
import DashBoard from "./(protected)/dashboard/page"
// import { useRouter } from 'next/router';
// import { usePathname } from 'next/navigation';

export default function Home() {
  // const [hasToken, setHasToken] = useState(false)
  // const router = useRouter();
  // const pathname = usePathname();

  // useEffect(() => {
  //     const token = localStorage.getItem('tokenSession');
  //     if (token) {
  //         setHasToken(true);
  //     } else if (pathname !== '/login') {
  //         window.location.href = "/login";
  //     }
  // }, [pathname]);

  return (
    <div className="h-[1200px] w-full p-2">
      <DashBoard />
    </div>
  )
}
