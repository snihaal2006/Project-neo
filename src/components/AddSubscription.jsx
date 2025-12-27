import { useContext, useState } from "react";
import { useHistory } from "react-router-dom";
import { SubscriptionContext } from "../context/SubscriptionContext";

function AddSubscription() {
  const { addSubscription } = useContext(SubscriptionContext);
  const history = useHistory();

  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [status, setStatus] = useState("Active");

  const handleSubmit = (e) => {
    e.preventDefault();

    addSubscription({
      id: Date.now(),
      name,
      price,
      status
    });

    history.push("/");
  };

  return (
    <div>
      <h1>Add New Subscription</h1>

      <form onSubmit={handleSubmit}>
        <input
          placeholder="Subscription Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          placeholder="Price"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
        />

        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
        >
          <option value="Active">Active</option>
          <option value="Paused">Paused</option>
          <option value="Cancelled">Cancelled</option>
        </select>

        <button type="submit">
          Add Subscription
        </button>
      </form>
    </div>
  );
}

export default AddSubscription;
