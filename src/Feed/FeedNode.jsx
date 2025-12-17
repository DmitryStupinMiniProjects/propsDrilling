import React from 'react';
import FeedType from "./FeedType.jsx";

const FeedNode = ({ product }) => {
  return (
    <div className="border p-3">
      <div className="border p-5 mb-2">
        <p
          className="text-gray-light text-sm"
        >
          Цена: { product.price }
        </p>
      </div>

      <FeedType
        product={product}
        user={product.user}
        meta={product.meta}
      />
</div>
  );
};

export default FeedNode;