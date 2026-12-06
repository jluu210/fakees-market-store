import ProductsPage from "./pages/ProductsPage";
import HomePage from "./pages/HomePage";
import AboutPage from "./pages/AboutPage";
import CartPage from "./pages/CartPage";
import ContactPage from "./pages/ContactPage";
import NotFoundPage from "./pages/NotFoundPage";
import BestSellersPage from "./pages/BestSellersPage";
import Footer from "./components/Footer";
import { CartProvider } from "./context/CartContext";
import AnnouncementBanner from "./components/AnnouncementBanner";
import SiteHeader from "./components/SiteHeader";

import { Route, Switch } from "react-router-dom";

export default function App() {
  return (
    <CartProvider>
      <div>
        <div className="app">
          <div>
            <AnnouncementBanner
              text={"Free Shipping on $50 dollars or more!"}
            />
            <SiteHeader />
          </div>
          <main>
            <Switch>
              <Route exact path="/" component={HomePage} />
              <Route path="/products" component={ProductsPage} />
              <Route path="/about" component={AboutPage} />
              <Route path="/cart" component={CartPage} />
              <Route path="/cart" component={CartPage} />
              <Route path="/contact" component={ContactPage} />
              <Route path="/best-sellers" component={BestSellersPage} />
              <Route component={NotFoundPage} />
            </Switch>
          </main>
          <Footer />
        </div>
      </div>
    </CartProvider>
  );
}
