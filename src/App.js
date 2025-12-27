import { BrowserRouter, Switch, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import SubscriptionList from "./components/SubscriptionList";
import AddSubscription from "./components/AddSubscription";
import SubscriptionDetails from "./components/SubscriptionDetails";
import SubscriptionStatus from "./components/SubscriptionStatus";

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Switch>
        <Route path="/" exact component={SubscriptionList} />
        <Route path="/add-subscription" component={AddSubscription} />
        <Route path="/subscription/:id" component={SubscriptionDetails} />
        <Route
          path="/subscription-status/:id"
          component={SubscriptionStatus}
        />
      </Switch>
    </BrowserRouter>
  );
}

export default App;
