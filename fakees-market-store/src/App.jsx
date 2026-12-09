import { Route, Switch } from "react-router-dom";

import AboutPage from "./pages/AboutPage.jsx";
import BestSellersPage from "./pages/BestSellersPage.jsx";
import CartPage from "./pages/CartPage.jsx";
import ContactPage from "./pages/ContactPage.jsx";
import HomePage from "./pages/HomePage.jsx";
import NotFoundPage from "./pages/NotFoundPage.jsx";
import ProductsPage from "./pages/ProductsPage.jsx";

import AnnouncementBanner from "./components/AnnouncementBanner.jsx";
import CartDrawer from "./components/CartDrawer.jsx";
import Footer from "./components/Footer.jsx";
import SiteHeader from "./components/SiteHeader.jsx";
import DealPage from "./pages/DealPage.jsx";
import { CartProvider } from "./context/CartContext.jsx";

export default function App() {
  return (
    <CartProvider>
      <div className="app">
        <AnnouncementBanner text="Free shipping on orders of $50 or more!" />
        <SiteHeader />

        <Switch>
          <Route exact path="/" component={HomePage} />
          <Route path="/products" component={ProductsPage} />
          <Route path="/about" component={AboutPage} />
          <Route path="/cart" component={CartPage} />
          <Route path="/contact" component={ContactPage} />
          <Route path="/best-sellers" component={BestSellersPage} />
          <Route path="/deal" component={DealPage} />
          <Route component={NotFoundPage} />
        </Switch>

        <Footer />
        <CartDrawer />
      </div>
    </CartProvider>
  );
}
