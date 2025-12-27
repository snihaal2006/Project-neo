import { useContext } from "react";
import { Link } from "react-router-dom";
import { SubscriptionContext } from "../context/SubscriptionContext";

function SubscriptionList() {
  const { subscriptions } = useContext(SubscriptionContext);

  return (
    <div>
      <h1>Subscription List</h1>

      {subscriptions.length === 0 && (
        <p>No subscriptions available</p>
      )}

      <ul>
        {subscriptions.map((sub) => (
          <li key={sub.id}>
            {/* ✅ NAME MUST BE A LINK */}
            <Link to={`/subscription/${sub.id}`}>
              {sub.name}
            </Link>{" "}
            - {sub.status}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default SubscriptionList;
