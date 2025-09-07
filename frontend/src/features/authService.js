import { api } from "./ExpenseService";

export const signup = (data) => api.post("/AuthController.php", { action: "signup", ...data });

export const login = (data) => api.post("/AuthController.php", { action: "login", ...data });

export const logout = () => api.post("/AuthController.php", { action: "logout" });
