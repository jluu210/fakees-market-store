import ProductsPage from "./pages/ProductsPage";
import Navigation from "./components/Navigation";
import HomePage from "./pages/HomePage";
import AboutPage from "./pages/AboutPage";
import CartPage from "./pages/CartPage";
import ContactPage from "./pages/ContactPage";
import NotFoundPage from "./pages/NotFoundPage";
import BestSellersPage from "./pages/BestSellersPage";

import { Route, Switch } from "react-router-dom";

export default function App() {
  return (
    <div>
      <div className="app">
        <main>
          <Switch>
            <Route exact path="/" component={HomePage} />
            <Route path="/products" component={ProductsPage} />
            <Route path="/about" component={AboutPage} />
            <Route path="/cart" component={CartPage} />
            <Route path="/contact" component={ContactPage} />
            <Route path="/best-sellers" component={BestSellersPage} />
            <Route component={NotFoundPage} />
          </Switch>
        </main>
      </div>
    </div>
  );
}
