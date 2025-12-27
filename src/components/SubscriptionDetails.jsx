import { useContext } from "react";
import { useParams, Link } from "react-router-dom";
import { SubscriptionContext } from "../context/SubscriptionContext";

function SubscriptionDetails() {
  const { id } = useParams();
  const { subscriptions } = useContext(SubscriptionContext);

  const subscription = subscriptions.find(
    (s) => s.id === Number(id)
  );

  if (!subscription) {
    return <p>Subscription not found!</p>;
  }

  return (
    <div>
      <h2>{subscription.name}</h2>
      <p>Price: {subscription.price}</p>
      <p>Status: {subscription.status}</p>

      <Link to={`/subscription-status/${subscription.id}`}>
        Update Subscription Status
      </Link>

      <br />

      <Link to="/">Back to Subscription List</Link>
    </div>
  );
}

export default SubscriptionDetails;
