import React from 'react';
import FeedHeader from "./FeedHeader.jsx";
import FeedFooter from "./FeedFooter.jsx";

const FeedType = ({ product, user, meta }) => {
  return (
    <div className="relative overflow-hidden">
      <FeedHeader
        name={product.name}
        count={product.collection_medias.length}
        user={user}
      />

      <FeedFooter
        product={product}
        like={meta.like}
        view={meta.view}
        comment={meta.comment}
      />
    </div>
  );
};

export default FeedType;