import ReactDOM from "react-dom/client";
import App from "./App";
import { SubscriptionProvider } from "./context/SubscriptionContext";

const root = ReactDOM.createRoot(
  document.getElementById("root")
);

root.render(
  <SubscriptionProvider>
    <App />
  </SubscriptionProvider>
);
