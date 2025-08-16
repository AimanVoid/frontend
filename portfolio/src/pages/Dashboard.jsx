import { useEffect, useState } from "react";
import ProfileForm from "../components/ProfileForm";
import ProfilePreview from "../components/ProfilePreview";
import api from "../services/api";

import React from "react";

export default function Dashboard() {
  const [profile, setProfile] = useState(null);
  const token = localStorage.getItem("token");

  const fetchProfile = async () => {
    try {
      const res = await api.get("/profile/me", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setProfile(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchProfile();
  }, []);

  return (
    <div className="p-4 grid grid-cols-1 md:grid-cols-2 gap-4">
      <ProfileForm onProfileSaved={fetchProfile} />
      <ProfilePreview profile={profile} />
    </div>
  );
}
