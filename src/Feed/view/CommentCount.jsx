import React, {useState} from 'react';

const CommentCount = ({comment}) => {
  let [count, setCount] = useState(comment)
  const [isActive, setIsActive] = useState(false)

  const handleClick = () => {
    setIsActive(prev => !prev)
    setCount((prev) => (isActive ? prev - 1 : prev + 1))
  }

  return (
    <div
      className={`${isActive ? "text-blue-500" : ''} flex gap-3 cursor-pointer select-none transition-all hover:scale-110`}
      onClick={handleClick}
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill={isActive ? 'currentColor' : 'none'}
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="feather feather-heart transition-all"
      >
        <path
          d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"
        ></path>
      </svg>
      {count}
    </div>
  )
    ;
};

export default CommentCount;