import React from "react";
export default function ProfilePreview({ profile }) {
  if (!profile) return <p>No profile to display</p>;

  return (
    <div className="p-4 border rounded">
      <h2 className="text-2xl font-bold">{profile.name}</h2>
      <p>Email: {profile.email}</p>
      <p>Skills: {profile.skills.join(", ")}</p>
      <p>
        GitHub: <a href={profile.github}>{profile.github}</a>
      </p>
      <h3 className="font-bold mt-2">Projects:</h3>
      <ul>
        {profile.projects.map((p, idx) => (
          <li key={idx}>
            <strong>{p.title}</strong>
          </li>
        ))}
      </ul>
    </div>
  );
}
