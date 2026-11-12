import { NavProvider, useNav } from "@/context/NavContext";
import { ShopProvider } from "@/context/ShopContext";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { WhatsAppFab } from "@/components/WhatsAppFab";
import { HomePage } from "@/pages/HomePage";
import { ShopPage } from "@/pages/ShopPage";
import { ProductDetailPage } from "@/pages/ProductDetailPage";
import { CategoriesPage } from "@/pages/CategoriesPage";
import { BrandsPage } from "@/pages/BrandsPage";
import { CartPage } from "@/pages/CartPage";
import { WishlistPage } from "@/pages/WishlistPage";
import { AboutPage } from "@/pages/AboutPage";
import { ContactPage } from "@/pages/ContactPage";
import { FaqPage } from "@/pages/FaqPage";
import { ShippingPage } from "@/pages/ShippingPage";
import { ReturnsPage } from "@/pages/ReturnsPage";

function Router() {
  const { route } = useNav();
  const path = route.path;

  if (path === "/" || path === "") return <HomePage />;

  if (path === "/shop") return <ShopPage />;
  if (path === "/categories") return <CategoriesPage />;
  if (path === "/brands") return <BrandsPage />;
  if (path === "/cart") return <CartPage />;
  if (path === "/wishlist") return <WishlistPage />;
  if (path === "/about") return <AboutPage />;
  if (path === "/contact") return <ContactPage />;
  if (path === "/faq") return <FaqPage />;
  if (path === "/shipping") return <ShippingPage />;
  if (path === "/returns") return <ReturnsPage />;

  if (path.startsWith("/product/")) {
    const id = decodeURIComponent(path.slice("/product/".length));
    return <ProductDetailPage id={id} />;
  }

  // 404
  return (
    <div className="container-px mx-auto max-w-3xl py-24 text-center">
      <h1 className="font-serif text-5xl text-charcoal-900">404</h1>
      <p className="mt-3 text-sm text-charcoal-500">
        The page you're looking for doesn't exist.
      </p>
      <a href="#/" className="btn-primary mt-6">Back to home</a>
    </div>
  );
}

function Shell() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <Router />
      </main>
      <Footer />
      <WhatsAppFab />
    </div>
  );
}

export default function App() {
  return (
    <NavProvider>
      <ShopProvider>
        <Shell />
      </ShopProvider>
    </NavProvider>
  );
}
