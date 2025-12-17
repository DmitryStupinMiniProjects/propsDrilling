import React, {useMemo} from 'react';
import {usePurchase} from "./hooks/usePurchase.js";

const HeaderApp = () => {
  const { purchased } = usePurchase()

  const calculatedSum = useMemo(() => {
    return purchased.reduce((total, product) => total + product.price, 0);
  }, [purchased]);

  return (
    <div className="p-3 text-2xl mb-10">Общая сумма покупок: {calculatedSum}</div>
  );
};

export default HeaderApp;