import React, { useState } from 'react';
import { FiSearch } from 'react-icons/fi';

interface SearchInputProps {
  placeholder?: string;
  onSearch: (searchTerm: string) => void;
}

const SearchInput: React.FC<SearchInputProps> = ({ placeholder = '', onSearch }) => {
  const [searchTerm, setSearchTerm] = useState('');

  const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const value = event.target.value;
    setSearchTerm(value);
    // Optional: trigger search on every keystroke
    // onSearch(value);
  };

  const handleButtonClick = () => {
    onSearch(searchTerm);
  };

  const handleKeyPress = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Enter') {
      onSearch(searchTerm);
    }
  };

  return (
    <div className="search-input-container flex items-center border border-gray-200 w-80 px-3 rounded-lg hover:border-gray-400 focus:outline-none">
      <input
        type="text"
        placeholder={placeholder}
        value={searchTerm}
        onChange={handleInputChange}
        onKeyPress={handleKeyPress}
        className="search-input flex-grow focus:outline-none"
      />
      <button
        onClick={handleButtonClick}
        className="search-button p-2"
        type="button"
      >
        <FiSearch className='text-2xl p-1 text-[1.8rem] text-gray-400 rounded-sm hover:bg-gray-200' />
      </button>
    </div>
  );
};

export default SearchInput;

// import React from 'react';
// import { FiSearch } from 'react-icons/fi';

// interface SearchInputProps {
//   placeholder?: string;
//   onSearch: (searchTerm: string) => void;
// }

// const SearchInput: React.FC<SearchInputProps> = ({ placeholder, onSearch }) => {
//   const handleSearch = (event: React.ChangeEvent<HTMLInputElement>) => {
//     const searchTerm = event.target.value;
//     onSearch(searchTerm);
//   };

//   return (
//     <div className="search-input-container flex items-center border border-gray-200 w-80 px-3  rounded-lg hover:border-gray-400 focus:outline-none">
//       <input
//         type="text"
//         placeholder={placeholder}
//         onChange={handleSearch}
//         className="search-input flex-grow  focus:outline-none "
//       />
//       <button
//         onClick={handleSearch}
//         className="search-button p-2 "
//       >
//         <FiSearch className='text-2xl p-1 text-[1.8rem] text-gray-400 rounded-sm hover:bg-gray-200'  />
//       </button>
//     </div>
//   );
// };

// export default SearchInput;

