
import { useEffect } from "react";

import socket from "./socket/socket";
import AppRoutes from "./routes/AppRoutes.jsx";
import PageLoader from "./components/common/PageLoader.jsx";

import useAuthStore from "./store/auth.store.js";
import useSettingStore from "./store/setting.store";

const App = () => {
  const user = useAuthStore((state) => state.user);
  const checkAuth = useAuthStore((state) => state.checkAuth);
  const checkingAuth = useAuthStore((state) => state.checkingAuth);

  const fetchSettings = useSettingStore(
    (state) => state.fetchSettings
  );

  // Initial authentication
  useEffect(() => {
    checkAuth();
  }, [checkAuth]);

  // Fetch settings
  useEffect(() => {
    fetchSettings();
  }, [fetchSettings]);

  // Socket connection and user room
  useEffect(() => {
    if (!user?._id) return;

    const joinRoom = () => {
      console.log("Socket connected:", socket.id);

      socket.emit("join", user._id);
      console.log("Joining user room:", user._id);
    };

    if (socket.connected) {
      joinRoom();
    }

    socket.on("connect", joinRoom);

    return () => {
      socket.off("connect", joinRoom);
    };
  }, [user?._id]);

  if (checkingAuth) {
    return <PageLoader />;
  }

  return <AppRoutes />;
};

export default App;
