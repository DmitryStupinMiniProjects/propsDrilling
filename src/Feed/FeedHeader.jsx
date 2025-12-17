import React from 'react';

const FeedHeader = ({count, user, name}) => {
  return (
    <>
      <div className="text-sm">
        <div>Creator - {user.full_name}</div>
        <div>Media count: {count}</div>
      </div>
      <h2 className="text-lg font-extrabold">{name}</h2>
    </>
  )
};

export default FeedHeader;