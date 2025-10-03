import React, { useEffect } from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import UsersList from "./pages/UsersList";
import UserDetails from "./pages/UserDetails";
import AddUser from "./pages/AddUser";
import { fetchUsers } from "./usersSlice";

export default function App() {
  const dispatch = useDispatch();
  const { list: users, status } = useSelector(state => state.users);

  useEffect(() => {
    if (status === "idle") dispatch(fetchUsers());
  }, [dispatch, status]);

  return (
    <BrowserRouter>
      <header className="flex justify-between items-center px-6 py-4 bg-blue-600 text-white shadow">
        <h1 className="text-xl font-bold">User Management</h1>
        <nav className="space-x-4">
          <Link className="hover:underline" to="/">Users</Link>
          <Link className="hover:underline" to="/add">Add User</Link>
        </nav>
      </header>
      <main className="container mx-auto px-4 py-6">
        <Routes>
          <Route path="/" element={<UsersList users={users} loading={status === "loading"} />} />
          <Route path="/users/:id" element={<UserDetails users={users} />} />
          <Route path="/add" element={<AddUser />} />
        </Routes>
      </main>
    </BrowserRouter>
  );
}
