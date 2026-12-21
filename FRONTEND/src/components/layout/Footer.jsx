import { Link } from "react-router-dom";

import Logo from "./Logo";
import FooterLinks from "./FooterLinks";
import Newsletter from "./Newsletter";
import SocialLinks from "./SocialLinks";

import { ShieldCheck, Truck, RotateCcw, Headset } from "lucide-react";

import useSettingStore from "../../store/setting.store";

const Footer = () => {
  const { settings } = useSettingStore();

  const general = settings?.general;
  const order = settings?.order;
  const payment = settings?.payment;

  const quickLinks = [
    { name: "Home", path: "/" },
    { name: "Shop", path: "/shop" },
    { name: "Wishlist", path: "/wishlist" },
    { name: "Cart", path: "/cart" },
  ];

  const customerLinks = [
    { name: "My Orders", path: "/orders" },
    { name: "Profile", path: "/profile" },
    { name: "Contact Us", path: "/contact" },
    { name: "Privacy Policy", path: "/privacy-policy" },
  ];

  const hasPaymentMethods =
    payment?.stripeEnabled || payment?.codEnabled || payment?.walletEnabled;

  return (
    <footer className="mt-16 border-t bg-gray-50">
      {/* Features */}

      <div className="border-b bg-white">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 py-8 sm:grid-cols-2 lg:grid-cols-4">
          <div className="flex items-center gap-4">
            <Truck size={32} className="text-black" />

            <div>
              <h3 className="font-semibold">Free Shipping</h3>

              <p className="text-sm text-gray-500">
                On orders above ₹{order?.freeDeliveryAmount ?? 999}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <RotateCcw size={32} className="text-black" />

            <div>
              <h3 className="font-semibold">Easy Returns</h3>

              <p className="text-sm text-gray-500">
                {order?.returnWindowDays ?? 7}
                -Day Return Policy
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <ShieldCheck size={32} className="text-black" />

            <div>
              <h3 className="font-semibold">Secure Payment</h3>

              <p className="text-sm text-gray-500">
                {payment?.stripeEnabled
                  ? "100% Secure Checkout"
                  : "Secure Shopping"}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <Headset size={32} className="text-black" />

            <div>
              <h3 className="font-semibold">Support</h3>

              <p className="text-sm text-gray-500">
                {general?.supportPhone ||
                  general?.storeEmail ||
                  "We're here to help"}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer */}

      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 md:grid-cols-2 lg:grid-cols-4">
        {/* Brand */}

        <div>
          <Logo />

          <p className="mt-5 text-sm leading-7 text-gray-600">
            Discover premium fashion with the latest trends, timeless styles,
            and quality you can trust.
          </p>

          <div className="mt-6">
            <SocialLinks />
          </div>
        </div>

        <FooterLinks title="Quick Links" links={quickLinks} />

        <FooterLinks title="Customer Service" links={customerLinks} />

        {/* Newsletter */}

        <div>
          <Newsletter />

          <div className="mt-8">
            <h3 className="mb-3 font-semibold">Accepted Payments</h3>

            {hasPaymentMethods ? (
              <div className="flex flex-wrap gap-2">
                {payment?.stripeEnabled && (
                  <>
                    <span className="rounded-lg border bg-white px-3 py-2 text-xs font-medium">
                      Visa
                    </span>

                    <span className="rounded-lg border bg-white px-3 py-2 text-xs font-medium">
                      Mastercard
                    </span>

                    <span className="rounded-lg border bg-white px-3 py-2 text-xs font-medium">
                      UPI
                    </span>

                    <span className="rounded-lg border bg-white px-3 py-2 text-xs font-medium">
                      RuPay
                    </span>
                  </>
                )}

                {payment?.codEnabled && (
                  <span className="rounded-lg border bg-white px-3 py-2 text-xs font-medium">
                    COD
                  </span>
                )}

                {payment?.walletEnabled && (
                  <span className="rounded-lg border bg-white px-3 py-2 text-xs font-medium">
                    Wallet
                  </span>
                )}
              </div>
            ) : (
              <p className="text-sm text-gray-500">
                Payment methods are currently unavailable.
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Bottom */}

      <div className="border-t bg-white">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 py-5 text-sm text-gray-500 md:flex-row">
          <p>
            © {new Date().getFullYear()} {general?.storeName || "Fashion Store"}
            . All rights reserved.
          </p>

          <div className="flex flex-wrap items-center gap-5">
            <Link to="/privacy-policy" className="transition hover:text-black">
              Privacy Policy
            </Link>

            <Link
              to="/terms-and-conditions"
              className="transition hover:text-black"
            >
              Terms & Conditions
            </Link>

            <Link to="/refund-policy" className="transition hover:text-black">
              Refund Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
