import { createContext, useContext, useState } from "react";

const OrdersContext = createContext();

export function OrdersProvider({ children }) {
  const [orders, setOrders] = useState(() => {
    const savedOrders = localStorage.getItem("orders");
    return savedOrders ? JSON.parse(savedOrders) : [];
  });

  function addOrder(order) {
    setOrders((currentOrders) => {
      const updatedOrders = [
        ...currentOrders,
        {
          ...order,
          id: Date.now(),
          orderDate: new Date().toLocaleString("id-ID"),
        },
      ];

      localStorage.setItem("orders", JSON.stringify(updatedOrders));

      return updatedOrders;
    });
  }

  return (
    <OrdersContext.Provider value={{ orders, addOrder }}>
      {children}
    </OrdersContext.Provider>
  );
}

export function useOrders() {
  return useContext(OrdersContext);
}
