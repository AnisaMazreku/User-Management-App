import React from "react";
import { useParams, Link } from "react-router-dom";

export default function UserDetails({ users }) {
  const { id } = useParams();
  const user = users.find(u => String(u.id) === String(id));

  if (!user)
    return (
      <div className="p-6 text-center text-slate-600">
        User not found.{" "}
        <Link className="text-blue-600 underline" to="/">
          Back
        </Link>
      </div>
    );

  return (
    <div className="mx-auto mt-10 max-w-2xl rounded-2xl bg-white shadow-lg border border-slate-200 overflow-hidden">
      <div className="flex items-center gap-6 bg-gradient-to-r from-blue-600 to-blue-500 p-6 text-white">
        <div className="h-20 w-20 flex items-center justify-center rounded-full bg-white text-blue-600 text-2xl font-bold shadow">
          {user.name?.[0] || "U"}
        </div>
        <div>
          <h2 className="text-2xl font-bold">{user.name}</h2>
          <p className="text-sm text-blue-100">{user.email}</p>
        </div>
      </div>

      <div className="p-6 space-y-4">
        <div>
          <h3 className="text-sm font-semibold text-slate-700">Contact</h3>
          <p className="text-sm text-slate-600">
            <span className="font-medium">Phone:</span> {user.phone || "N/A"}
          </p>
          <p className="text-sm text-slate-600">
            <span className="font-medium">Website:</span> {user.website || "N/A"}
          </p>
        </div>

        <div>
          <h3 className="text-sm font-semibold text-slate-700">Address</h3>
          <p className="text-sm text-slate-600">
            {user.address?.suite}, {user.address?.street}
          </p>
          <p className="text-sm text-slate-600">
            {user.address?.city} {user.address?.zipcode}
          </p>
        </div>

        <div>
          <h3 className="text-sm font-semibold text-slate-700">Company</h3>
          <p className="text-sm text-slate-600">{user.company?.name}</p>
          <p className="text-xs text-slate-500">{user.company?.catchPhrase}</p>
        </div>
      </div>

      <div className="px-6 py-4 bg-slate-50 border-t border-slate-200 text-right">
        <Link
          to="/"
          className="inline-block rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 transition"
        >
          ← Back
        </Link>
      </div>
    </div>
  );
}
