import { useContext, useState } from "react";
import { useParams, useHistory } from "react-router-dom";
import { SubscriptionContext } from "../context/SubscriptionContext";

function SubscriptionStatus() {
  const { id } = useParams();
  const history = useHistory();
  const { subscriptions, updateStatus } = useContext(SubscriptionContext);

  const subscription = subscriptions.find(
    (s) => s.id === Number(id)
  );

  const [status, setStatus] = useState(
    subscription?.status || "Active"
  );

  if (!subscription) return null;

  const handleUpdate = () => {
    updateStatus(subscription.id, status);
    history.push(`/subscription/${subscription.id}`);
  };

  return (
    <div>
      <h2>Update Subscription Status</h2>

      <select
        value={status}
        onChange={(e) => setStatus(e.target.value)}
      >
        <option value="Active">Active</option>
        <option value="Paused">Paused</option>
        <option value="Cancelled">Cancelled</option>
      </select>

      <button onClick={handleUpdate}>
        Update Status
      </button>
    </div>
  );
}

export default SubscriptionStatus;
