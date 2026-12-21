import { ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";

const FooterLinks = ({ title, links }) => {
  return (
    <div>
      <h3 className="mb-5 text-lg font-bold text-gray-900">{title}</h3>

      <ul className="space-y-3">
        {links.map((link) => (
          <li key={link.name}>
            <Link
              to={link.path}
              className="group flex items-center gap-2 text-sm font-medium text-gray-600 transition-all duration-300 hover:translate-x-1 hover:text-black"
            >
              <ChevronRight
                size={16}
                className="text-gray-400 transition-all duration-300 group-hover:text-black"
              />

              <span>{link.name}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default FooterLinks;
