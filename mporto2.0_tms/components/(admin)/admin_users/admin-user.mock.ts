import { AdminUser } from "./admin-user.types";

export const mockAdminUsers: AdminUser[] = [
  {
    id: "user-001",
    email: "admin@mporto.com",
    displayName: "John Admin",
    status: "Active",
    role: "Miracle Admin",
    // tenant undefined = Global
    lastLogin: new Date("2024-12-15T09:30:00Z"),
    createdAt: new Date("2024-01-01T00:00:00Z"),
    updatedAt: new Date("2024-12-15T09:30:00Z"),
    isCurrentUser: true, // This is the current user
  },
  {
    id: "user-002",
    email: "sarah.admin@mporto.com",
    displayName: "Sarah Johnson",
    status: "Active",
    role: "Miracle Admin",
    tenant: "TechCorp",
    lastLogin: new Date("2024-12-14T14:20:00Z"),
    createdAt: new Date("2024-02-15T10:00:00Z"),
    updatedAt: new Date("2024-12-14T14:20:00Z"),
  },
  {
    id: "user-008",
    email: "emma.security@mporto.com",
    displayName: "Emma Garcia",
    status: "Active",
    role: "Miracle Admin",
    // tenant undefined = Global
    lastLogin: new Date("2024-12-11T15:30:00Z"),
    createdAt: new Date("2024-07-18T11:20:00Z"),
    updatedAt: new Date("2024-12-11T15:30:00Z"),
  },
];

// Helper function to get current user
export const getCurrentUser = (): AdminUser => {
  return mockAdminUsers.find(user => user.isCurrentUser) || mockAdminUsers[0];
};

// Helper function to check if user can be deactivated (not self, not last Miracle Admin)
export const canDeactivateUser = (userId: string): boolean => {
  const user = mockAdminUsers.find(u => u.id === userId);
  if (!user) return false;

  // Can't deactivate current user
  if (user.isCurrentUser) return false;

  // Can't deactivate if this is the last Miracle Admin
  if (user.role === "Miracle Admin") {
    const miracleAdminCount = mockAdminUsers.filter(u =>
      u.status === "Active" && u.role === "Miracle Admin"
    ).length;
    return miracleAdminCount > 1;
  }

  return true;
};

// Helper function to check if user can be suspended (not current user)
export const canSuspendUser = (userId: string): boolean => {
  const user = mockAdminUsers.find(u => u.id === userId);
  return user ? !user.isCurrentUser : false;
};
