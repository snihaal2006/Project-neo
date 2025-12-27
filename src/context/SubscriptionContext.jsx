import { createContext, useState } from "react";

export const SubscriptionContext = createContext();

export const SubscriptionProvider = ({ children }) => {
  const [subscriptions, setSubscriptions] = useState([]);

  const addSubscription = (subscription) => {
    setSubscriptions((prev) => [...prev, subscription]);
  };

  const updateStatus = (id, status) => {
    setSubscriptions((prev) =>
      prev.map((sub) =>
        sub.id === id ? { ...sub, status } : sub
      )
    );
  };

  return (
    <SubscriptionContext.Provider
      value={{ subscriptions, addSubscription, updateStatus }}
    >
      {children}
    </SubscriptionContext.Provider>
  );
};
