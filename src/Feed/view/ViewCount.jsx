import React, {useState} from 'react';

const ViewCount = ({ view }) => {
  let [count, setCount] = useState(view)
  const [isActive, setIsActive] = useState(false)

  const handleClick = () => {
    setIsActive(prev => !prev)
    setCount((prev) => (isActive ? prev - 1 : prev + 1))
  }

  return (
    <div
      className={`${isActive ? "text-green-500" : ''} flex gap-3 cursor-pointer select-none transition-all hover:scale-110`}
      onClick={handleClick}
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="feather feather-eye transition-all"
      >
        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
        <circle
          cx="12"
          cy="12"
          r="3"
        ></circle>
      </svg>

      {count}
    </div>
  );
};

export default ViewCount;