import React from "react";

export default function UserCard({ user }) {
  return (
    <div className="rounded-2xl bg-white border border-slate-200 shadow-sm hover:shadow-md transition p-6 min-h-[200px] flex flex-col justify-between">
      <div className="flex items-center gap-4">
        <div className="h-16 w-16 flex items-center justify-center rounded-full bg-blue-100 text-blue-600 text-xl font-bold">
          {user.name?.[0] || "U"}
        </div>
        <div className="min-w-0">
          <h3 className="text-lg font-semibold text-slate-800 truncate">
            {user.name}
          </h3>
          <p className="text-sm text-slate-600 truncate">{user.email}</p>
        </div>
      </div>

      <div className="mt-6">
        <p className="text-sm text-slate-500">
          {user.company?.name || "No Company"}
        </p>
      </div>
    </div>
  );
}
