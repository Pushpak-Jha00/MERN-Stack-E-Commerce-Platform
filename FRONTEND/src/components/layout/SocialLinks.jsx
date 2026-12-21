import {
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaLinkedinIn,
  FaYoutube,
} from "react-icons/fa";

import useSettingStore from "../../store/setting.store";

const SocialLinks = () => {
  const { settings } = useSettingStore();

  const social = settings?.social;

  const socialLinks = [
    {
      name: "Facebook",
      icon: FaFacebookF,
      href: social?.facebook,
      hover: "hover:bg-blue-600 hover:border-blue-600",
    },
    {
      name: "Instagram",
      icon: FaInstagram,
      href: social?.instagram,
      hover: "hover:bg-pink-600 hover:border-pink-600",
    },
    {
      name: "Twitter",
      icon: FaTwitter,
      href: social?.twitter,
      hover: "hover:bg-sky-500 hover:border-sky-500",
    },
    {
      name: "LinkedIn",
      icon: FaLinkedinIn,
      href: social?.linkedin,
      hover: "hover:bg-blue-700 hover:border-blue-700",
    },
    {
      name: "YouTube",
      icon: FaYoutube,
      href: social?.youtube,
      hover: "hover:bg-red-600 hover:border-red-600",
    },
  ];

  return (
    <div className="flex items-center gap-3">
      {socialLinks
        .filter((item) => item.href)
        .map(({ name, icon: Icon, href, hover }) => (
          <a
            key={name}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={name}
            className={`group flex h-11 w-11 items-center justify-center rounded-full border border-gray-300 bg-white text-gray-600 transition-all duration-300 hover:-translate-y-1 hover:text-white hover:shadow-lg ${hover}`}
          >
            <Icon
              size={18}
              className="transition-transform duration-300 group-hover:scale-110"
            />
          </a>
        ))}
    </div>
  );
};

export default SocialLinks;
