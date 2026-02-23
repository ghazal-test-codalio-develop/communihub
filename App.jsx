
import "./styles.css";
import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { HeroUIProvider } from "@heroui/react";
import Layout from "./components/Layout";
import Landing from "./pages/Landing";
import Profile from "./pages/Profile";
import Myprofile from "./pages/Myprofile";
import Userprofile from "./pages/Userprofile";
import Createpost from "./pages/Createpost";
import Settings from "./pages/Settings";
import Accountsettings from "./pages/Accountsettings";
import Privacysettings from "./pages/Privacysettings";
import Notificationsettings from "./pages/Notificationsettings";
import Admin from "./pages/Admin";
import Contentmoderation from "./pages/Contentmoderation";
import Usermanagement from "./pages/Usermanagement";
import Adminanalytics from "./pages/Adminanalytics";
import Auth from "./pages/Auth";
import Login from "./pages/Login";
import Signup from "./pages/Signup";

function App() {
  return (
    <HeroUIProvider>
      <BrowserRouter basename={import.meta.env.BASE_URL}>
        <Layout>
          <Routes>
                  <Route path="/" element={<Landing />} />
      <Route path="/profile" element={<Profile />} />
      <Route path="/profile/me" element={<Myprofile />} />
      <Route path="/profile/:username" element={<Userprofile />} />
      <Route path="/create-post" element={<Createpost />} />
      <Route path="/settings" element={<Settings />} />
      <Route path="/settings/account" element={<Accountsettings />} />
      <Route path="/settings/privacy" element={<Privacysettings />} />
      <Route path="/settings/notifications" element={<Notificationsettings />} />
      <Route path="/admin" element={<Admin />} />
      <Route path="/admin/content" element={<Contentmoderation />} />
      <Route path="/admin/users" element={<Usermanagement />} />
      <Route path="/admin/analytics" element={<Adminanalytics />} />
      <Route path="/auth" element={<Auth />} />
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
          </Routes>
        </Layout>
      </BrowserRouter>
    </HeroUIProvider>
  );
}

export default App;
