import React, { useEffect, useRef, useState } from 'react';
import { IoIosArrowDown } from 'react-icons/io';
import { FiEdit } from 'react-icons/fi';

interface Option {
  label: string;
  onClick?: () => void;
  icon?: React.ElementType;
}

interface FormDropdownBtnProps {
    Icon?: React.ElementType;
    label?: string;
    handleClick?: () => void;
    isOpen: boolean;
    setIsOpen: React.Dispatch<React.SetStateAction<boolean>>;
    options:Option[]
  }

const FormDropdownBtn: React.FC<FormDropdownBtnProps> = ({
  Icon,
  label = 'Actions',
  handleClick,
  isOpen, setIsOpen,
  options
}) => {
//   const [isOpen, setIsOpen] = useState(false);
  const tooltipRef = useRef<HTMLDivElement>(null);

  const toggleMenu = () => {
    setIsOpen((prev) => !prev);
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (tooltipRef.current && !tooltipRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener('click', handleClickOutside);
    } else {
      document.removeEventListener('click', handleClickOutside);
    }

    return () => {
      document.removeEventListener('click', handleClickOutside);
    };
  }, [isOpen]);

 

  const handleOptionClick = (onClick?: () => void) => {
    if (typeof onClick === 'function') {
      onClick();
    }
  };

  return (
    <div className="relative items-center">
      <div className="ml-2 mr-3 flex w-[125px] justify-between rounded-md bg-[#0073EA] pl-3">
        <div
          onClick={handleClick}
          className="flex grow cursor-pointer items-center gap-[4px] border-r border-r-gray-500 py-2 text-[14px] text-white"
        >
          {Icon ? <Icon /> : null}
          <span className="font-medium">{label}</span>
        </div>
        <div className="flex items-center px-2 text-white">
          <IoIosArrowDown
            onClick={options.length > 0 ? toggleMenu : undefined}
            className="text-[18px]"
          />
        </div>
      </div>

      {isOpen && (
        <div
          ref={tooltipRef}
          className="absolute left-[60px] z-50 mt-2 w-[170px] rounded-[4px] border border-gray-300 bg-white shadow-lg"
        >
          <div className="flex flex-col items-center">
            {options.length === 0 ? (
              <div className="text-gray-500">No options available</div>
            ) : (
              options.map((option, index) => (
                <div
                  key={index}
                  className="my-[2px] flex w-full cursor-pointer items-center gap-4 py-1 pl-4 text-customblack hover:bg-customLightGray"
                  onClick={() => handleOptionClick(option.onClick)}
                >
                  {option.icon ? React.createElement(option.icon, { size: 18 }) : null}
                  <span>{option.label}</span>
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default FormDropdownBtn;
