// 

"use client";
import React from "react";
import dynamic from "next/dynamic";


// Dynamically import components with TypeScript types
const MainHeader = dynamic(
  () =>
    import(
      "../../../../../components/misc/pureComponents/mainHeader/MainHeader"
    ),
  { ssr: false }
);

const PMBody = dynamic(
  () => import("./_components/PMMainGrid/productmastermaingrid/PMBody"),
  { ssr: false }
);

// Define the Page component with TypeScript annotations
const Page: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <div className="h-fit">
        <MainHeader
          heading="Product Master"
          ptext="Welcome to Product Master! Here you can create and manage new products and kits."
        />
      </div>
      <div className="flex-1">
        <PMBody />
      </div>
    </div>
  );
};

export default Page;

