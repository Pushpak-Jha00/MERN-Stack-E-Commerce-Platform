import { Link } from "react-router-dom";

const PageHeader = ({ title, subtitle, buttonText, buttonLink }) => {
  return (
    <div className="mb-6 flex items-center justify-between">
      <div>
        <h1 className="text-3xl font-bold">{title}</h1>

        {subtitle && <p className="mt-1 text-gray-500">{subtitle}</p>}
      </div>

      {buttonText && buttonLink && (
        <Link
          to={buttonLink}
          className="rounded-lg bg-indigo-600 px-4 py-2 text-white hover:bg-indigo-700"
        >
          {buttonText}
        </Link>
      )}
    </div>
  );
};

export default PageHeader;
