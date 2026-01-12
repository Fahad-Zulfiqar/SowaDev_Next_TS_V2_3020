import React from 'react';
import { BsArrowRightCircle } from 'react-icons/bs';
import { GrExpand } from 'react-icons/gr';
import { IoMdCopy } from 'react-icons/io';
import { RiDeleteBin6Line } from 'react-icons/ri';

interface Option {
  label: string;
  icon: React.ComponentType<any>;
  hide: boolean;
  onClick: () => void;
}

interface MoreOptionProps {
  options: Option[];
}

const PMGridMoreOption: React.FC = () => {
  const options: Option[] = [
    {
      label: 'Open Project',
      icon: GrExpand,
      hide: false,
      onClick: () => {
        console.log('Open Project clicked');
      },
    },
    {
      label: 'Move to',
      icon: BsArrowRightCircle,
      hide: false,
      onClick: () => {
        console.log('Move to clicked');
      },
    },
    {
      label: 'Duplicate',
      icon: IoMdCopy,
      hide: false,
      onClick: () => {
        console.log('Duplicate clicked');
      },
    },
    {
      label: 'Delete',
      icon: RiDeleteBin6Line,
      hide: false,
      onClick: () => {
        console.log('Delete clicked');
      },
    },
  ];

  return (
    <div>
      <MoreOption {...{ options }} />
    </div>
  );
};

// Update the MoreOption component to accept MoreOptionProps
const MoreOption: React.FC<MoreOptionProps> = ({ options }) => {
  // component code here
  return (
    <div>
      {options.map((option, index) => (
        <div key={index}>
          <option.icon />
          <span>{option.label}</span>
        </div>
      ))}
    </div>
  );
};

export default PMGridMoreOption;