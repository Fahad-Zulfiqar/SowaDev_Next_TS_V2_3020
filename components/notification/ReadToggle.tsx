import React from 'react';

interface Props {
  isActive: boolean;
  toggleActive: () => void;
}

const ReadToggle: React.FC<Props> = ({ isActive, toggleActive }) => {
  return (
    <div className="flex mt-1">
      <div
        onClick={toggleActive}
        className={`relative w-11 h-5 rounded-full cursor-pointer transition-colors px-1 flex items-center ${
          isActive ? 'bg-green-600' : 'bg-black'
        }`}
      >
        {/* Status icon */}
        <div
          className={`absolute top-1/2 -translate-y-1/2 ${
            isActive ? 'right-6' : 'right-1'
          }`}
        >
          {isActive ? (
            <svg
              viewBox="0 0 12 12"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="w-4 h-4 text-white"
            >
              <path
                fill="currentColor"
                fillRule="evenodd"
                d="m11.06 3-6.25 7a.75.75 0 0 1-1.15-.037l-2.75-3.5 1.18-.926 2.197 2.796L9.94 2z"
                clipRule="evenodd"
              />
            </svg>
          ) : (
            <svg
              viewBox="0 0 12 12"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="w-4 h-4 text-white"
            >
              <path
                fill="currentColor"
                fillRule="evenodd"
                d="m7.06 6 3.47-3.47-1.06-1.06L6 4.94 2.53 1.47 1.47 2.53 4.94 6 1.47 9.47l1.06 1.06L6 7.06l3.47 3.47 1.06-1.06z"
                clipRule="evenodd"
              />
            </svg>
          )}
        </div>

        {/* Toggle circle */}
        <div
          className={`w-4 h-4 bg-white rounded-full shadow-md transform transition-transform duration-200 ease-in-out ${
            isActive ? 'translate-x-5' : 'translate-x-0'
          }`}
        />
      </div>
    </div>
  );
};

export default ReadToggle;
