const UserAvatar = ({ user }) => {
  if (user.avatar) {
    return (
      <img
        src={user.avatar}
        alt={`${user.firstName} ${user.lastName}`}
        className="h-12 w-12 rounded-full object-cover"
      />
    );
  }

  return (
    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-indigo-600 font-semibold text-white">
      {user.firstName?.charAt(0)}
      {user.lastName?.charAt(0)}
    </div>
  );
};

export default UserAvatar;
