import { BadgeCheck, RefreshCcw, ShieldCheck, Truck } from "lucide-react";

const ProductExtraInfo = ({ product }) => {
  const features = [
    {
      title: "Free Delivery",
      description: "Delivered in 3–7 business days.",
      icon: Truck,
      color: "text-green-600",
      bg: "bg-green-50",
    },
    {
      title: "100% Authentic",
      description: "Guaranteed genuine branded products.",
      icon: ShieldCheck,
      color: "text-blue-600",
      bg: "bg-blue-50",
    },
    {
      title: "Easy Replacement",
      description: product.replacement?.allowed
        ? `${product.replacement.days} Days Replacement`
        : "Replacement not available",
      icon: RefreshCcw,
      color: "text-orange-600",
      bg: "bg-orange-50",
    },
    {
      title: "Quality Checked",
      description: "Every item is inspected before dispatch.",
      icon: BadgeCheck,
      color: "text-purple-600",
      bg: "bg-purple-50",
    },
  ];

  return (
    <section className="space-y-5">
      <div>
        <h3 className="text-xl font-semibold text-gray-900">
          Why You'll Love It
        </h3>

        <p className="mt-1 text-sm text-gray-500">
          Shop confidently with premium service and trusted quality.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {features.map((feature) => {
          const Icon = feature.icon;

          return (
            <div
              key={feature.title}
              className="rounded-2xl border border-gray-200 bg-white p-5 transition-all duration-300 hover:-translate-y-1 hover:border-gray-300 hover:shadow-lg"
            >
              <div
                className={`mb-4 flex h-12 w-12 items-center justify-center rounded-xl ${feature.bg}`}
              >
                <Icon size={22} className={feature.color} />
              </div>

              <h4 className="font-semibold text-gray-900">{feature.title}</h4>

              <p className="mt-2 text-sm leading-6 text-gray-500">
                {feature.description}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default ProductExtraInfo;
