import React from 'react';
import { BiMessageRoundedAdd } from 'react-icons/bi';

interface PMRightDrawerProps {
  // Add any props you want to pass to the component here
}

const PMRightDrawer: React.FC<PMRightDrawerProps> = () => {
  // const handleOpenDrawr = () => {
  //   // Add the logic for handling the drawer open/close here
  // }

  return (
    <div>
      <BiMessageRoundedAdd className="text-[25px] text-gray-500" />
    </div>
  );
};

export default PMRightDrawer;