'use client'
import React from 'react'
import dynamic from 'next/dynamic'

// Dynamically import the PhysicalCountBody component without SSR
const PhysicalCountBody = dynamic(() => import("./_components/PhysicalCountBody"), {
  ssr: false,
});

// Dynamically import the PhyscialCountMHead component with appropriate types
const PhysicalCountHeader = dynamic(() => import("./_components/PhysicalCountHeader/Header"), {
  ssr: false,
}) as React.ComponentType<{ heading: string; ptext: string }>;

// const PhysicalHeader = dynamic(() => import("./_components/PhysicalCountTopNav/PhysicalCountHeader"), {
//   ssr: false,
// }) as React.ComponentType<{ heading: string; ptext: string }>;

function page() {
  return (
    <div className='h-[93vh]  flex flex-col'>
      <div className='h-fit'>
        <PhysicalCountHeader heading="Physical Count" ptext="This is an example text" />

      </div>
      <div className='overflow-auto grow w-full'>
        <PhysicalCountBody />
      </div>
    </div>
  );
}

export default page;
