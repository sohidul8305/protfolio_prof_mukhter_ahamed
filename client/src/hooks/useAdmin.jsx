// Simple sessionStorage-based admin state — no token, no verify
export const useAdmin = () => {
  const isAdmin = () => sessionStorage.getItem("adminAuth") === "true";
  const setAdmin = () => sessionStorage.setItem("adminAuth", "true");
  const logout = () => sessionStorage.removeItem("adminAuth");
  return { isAdmin, setAdmin, logout };
};
