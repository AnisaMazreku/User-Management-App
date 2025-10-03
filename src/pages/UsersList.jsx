import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { useDispatch } from "react-redux";
import UserCard from "../components/UserCard";
import { deleteUser } from "../usersSlice";
import EditUserModal from "../components/EditUserModal";
import DeleteUserModal from "../components/DeleteUserModal";

export default function UsersList({ users, loading }) {
  const dispatch = useDispatch();
  const [query, setQuery] = useState("");
  const [sortBy, setSortBy] = useState("");
  const [editingUser, setEditingUser] = useState(null);
  const [deletingUser, setDeletingUser] = useState(null);
  const [menuOpenId, setMenuOpenId] = useState(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    let list = users;
    if (q)
      list = list.filter((u) =>
        (u.name + u.email).toLowerCase().includes(q)
      );
    if (sortBy === "name")
      list = [...list].sort((a, b) => a.name.localeCompare(b.name));
    if (sortBy === "company")
      list = [...list].sort((a, b) =>
        (a.company?.name || "").localeCompare(b.company?.name || "")
      );
    return list;
  }, [users, query, sortBy]);

  if (loading)
    return <p className="text-center mt-10">Loading users...</p>;

  return (
    <div className="mt-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between mb-6">
        <input
          className="w-full sm:max-w-sm rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="Search name or email"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <select
          className="w-full sm:w-auto rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-500"
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
        >
          <option value="">Sort</option>
          <option value="name">Name</option>
          <option value="company">Company</option>
        </select>
      </div>

      {filtered.length === 0 ? (
        <p className="text-center text-slate-500 py-12">No users found.</p>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {filtered.map((user) => (
            <div key={user.id} className="relative">
              <Link to={`/users/${user.id}`} className="block">
                <UserCard user={user} />
              </Link>

              <div className="absolute top-3 right-3">
                <button
                  className="p-2 rounded-full hover:bg-slate-100"
                  onClick={() =>
                    setMenuOpenId(menuOpenId === user.id ? null : user.id)
                  }
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-5 w-5 text-slate-600"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <circle cx="5" cy="12" r="1.5" />
                    <circle cx="12" cy="12" r="1.5" />
                    <circle cx="19" cy="12" r="1.5" />
                  </svg>
                </button>

                {menuOpenId === user.id && (
                  <div className="absolute right-0 mt-2 w-32 rounded-md border border-slate-200 bg-white shadow-md z-10">
                    <button
                      className="w-full text-left px-3 py-2 text-sm hover:bg-slate-100"
                      onClick={() => {
                        setEditingUser(user);
                        setMenuOpenId(null);
                      }}
                    >
                      Edit
                    </button>
                    <button
                      className="w-full text-left px-3 py-2 text-sm text-red-600 hover:bg-red-50"
                      onClick={() => {
                        setDeletingUser(user);
                        setMenuOpenId(null);
                      }}
                    >
                      Delete
                    </button>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {editingUser && (
        <EditUserModal
          user={editingUser}
          onClose={() => setEditingUser(null)}
        />
      )}

      {deletingUser && (
        <DeleteUserModal
          isOpen={!!deletingUser}
          onClose={() => setDeletingUser(null)}
          onDelete={() => {
            dispatch(deleteUser(deletingUser.id));
            setDeletingUser(null);
          }}
        />
      )}
    </div>
  );
}
