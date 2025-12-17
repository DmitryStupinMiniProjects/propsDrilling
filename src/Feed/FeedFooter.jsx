import React from 'react';
import ViewCount from "./view/ViewCount.jsx";
import CommentCount from "./view/CommentCount.jsx";
import LikeCount from "./view/LikeCount.jsx";
import {usePurchase} from "../hooks/usePurchase.js";

const FeedFooter = ({ product, like, view, comment }) => {
  const { buyProduct } = usePurchase()

  return (
    <div className="mt-10 flex gap-4 bg-amber-100 p-1 justify-center items-center">
      <CommentCount comment={comment} />
      <LikeCount like={like} />
      <ViewCount view={view} />
      <button
        className="bg-black text-white p-2"
        onClick={() => buyProduct(product)}
      >
        Купить
      </button>
    </div>
  );
};

export default FeedFooter;