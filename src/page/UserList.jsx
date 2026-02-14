import React, { useState, useEffect } from "react";
import Button from "../components/Button";
import Model from "../components/Model";
import Table from "../components/Table";

const UserList = () => {
  const [users, setUsers] = useState([]);
  const [isOpen, setIsOpen] = useState(false);
  const [editUser, setEditUser] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const API_URL = "http://localhost:8080/api/users";

  // Fetch all users
  const fetchUsers = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(API_URL);
      if (!res.ok) {
        throw new Error(`HTTP error! status: ${res.status}`);
      }
      const data = await res.json();
      setUsers(data);
    } catch (error) {
      console.error("Error fetching users:", error);
      setError("Failed to fetch users. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  // Save user (Create or Update)
  const saveUser = async (userData) => {
    setLoading(true);
    setError(null);
    
    try {
      let response;
      
      if (editUser) {
        // UPDATE - Include ID in both URL and body
        const userWithId = { 
          ...userData, 
          id: editUser.id 
        };
        
        response = await fetch(`${API_URL}/${editUser.id}`, {
          method: "PUT",
          headers: { 
            "Content-Type": "application/json",
            "Accept": "application/json"
          },
          body: JSON.stringify(userWithId),
        });
      } else {
        // CREATE
        response = await fetch(API_URL, {
          method: "POST",
          headers: { 
            "Content-Type": "application/json",
            "Accept": "application/json"
          },
          body: JSON.stringify(userData),
        });
      }

      const responseData = await response.text();
      
      if (!response.ok) {
        throw new Error(responseData || `HTTP error! status: ${response.status}`);
      }

      // Success - refresh users list
      setEditUser(null);
      setIsOpen(false);
      await fetchUsers();
      
    } catch (error) {
      console.error("Error saving user:", error);
      setError(error.message || "Failed to save user. Please try again.");
      alert(error.message || "Failed to save user. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  // Delete user
  const deleteUser = async (id) => {
    if (!window.confirm("Are you sure you want to delete this user?")) {
      return;
    }
    
    setLoading(true);
    setError(null);
    
    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: "DELETE",
        headers: {
          "Accept": "application/json"
        }
      });

      const responseData = await response.text();
      
      if (!response.ok) {
        throw new Error(responseData || `HTTP error! status: ${response.status}`);
      }

      // Success - refresh users list
      await fetchUsers();
      
    } catch (error) {
      console.error("Error deleting user:", error);
      setError(error.message || "Failed to delete user. Please try again.");
      alert(error.message || "Failed to delete user. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (user) => {
    setEditUser(user);
    setIsOpen(true);
  };

  const handleAdd = () => {
    setEditUser(null);
    setIsOpen(true);
  };

  return (
    <div className="p-8">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-800">User Management</h1>
        <div className="flex gap-4">
          {error && (
            <div className="text-red-600 bg-red-100 px-4 py-2 rounded-lg">
              {error}
            </div>
          )}
          <Button
            title={loading ? "Loading..." : "Add User"}
            onClick={handleAdd}
            disabled={loading}
          />
        </div>
      </div>

      {/* Loading State */}
      {loading && !users.length ? (
        <div className="text-center py-8">
          <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-gray-900"></div>
          <p className="mt-2 text-gray-600">Loading users...</p>
        </div>
      ) : (
        /* Table Component */
        <Table
          data={users}
          onEdit={handleEdit}
          onDelete={(user) => deleteUser(user.id)}
          loading={loading}
        />
      )}

      {/* Modal Component */}
      <Model
        isOpen={isOpen}
        onClose={() => {
          setIsOpen(false);
          setEditUser(null);
          setError(null);
        }}
        onAdd={saveUser}
        editData={editUser}
        loading={loading}
      />
    </div>
  );
};

export default UserList;