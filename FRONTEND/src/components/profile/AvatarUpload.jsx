import { useRef, useState } from "react";
import { Camera } from "lucide-react";

import useUserStore from "../../store/user.store";

const AvatarUpload = () => {
  const fileInputRef = useRef(null);

  const { user, updateUserAvatar } = useUserStore();

  const [preview, setPreview] = useState(null);

  const handleImageChange = async (e) => {
    const file = e.target.files?.[0];

    if (!file) return;

    setPreview(URL.createObjectURL(file));

    await updateUserAvatar(file);
  };

  return (
    <div className="relative">
      <img
        src={
          preview ||
          user?.avatar ||
          `https://ui-avatars.com/api/?name=${encodeURIComponent(
            `${user.firstName} ${user.lastName}`,
          )}`
        }
        alt="Profile"
        className="h-32 w-32 rounded-full border-4 border-white object-cover shadow-lg"
      />

      <button
        type="button"
        onClick={() => fileInputRef.current?.click()}
        className="absolute bottom-1 right-1 rounded-full bg-black p-2 text-white hover:bg-gray-800"
      >
        <Camera size={18} />
      </button>

      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        hidden
        onChange={handleImageChange}
      />
    </div>
  );
};

export default AvatarUpload;
