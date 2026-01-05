import { defineStore } from "pinia";
import api from "@/config/axios";

export const useAuthStore = defineStore("auth", {
  state: () => ({
    token: null,

    user: null,

    isAuthenticated: false,

    loading: false,

    error: null,
  }),

  getters: {
    // Check if user is an admin
    isAdmin: (state) => {
      return state.user?.role === "admin";
    },

    // Check if user is a designer
    isDesigner: (state) => {
      return state.user?.role === "designer";
    },

    // Check if user is a client
    isClient: (state) => {
      return state.user?.role === "client";
    },

    // Get the user's full name
    fullName: (state) => {
      if (!state.user) return "";
      return `${state.user.first_name} ${state.user.last_name}`;
    },
  },

  actions: {
    async register(userData) {
      // Set loading to true (show loading spinner)
      this.loading = true;
      this.error = null;

      try {
        // Make POST request to /auth/register
        const response = await api.post("/auth/register", userData);

        // Backend returns: { access_token: "jwt_token_here" }
        this.token = response.data.access_token;

        // Save token to localStorage so it persists on page refresh
        localStorage.setItem("auth_token", this.token);

        // Mark user as authenticated
        this.isAuthenticated = true;

        // Get the user's information
        await this.fetchCurrentUser();

        // Return the response for the component to use
        return response.data;
      } catch (error) {
        // If registration fails, store the error message
        this.error = error.response?.data?.message || "Registration failed";

        // Re-throw so the component knows it failed
        throw error;
      } finally {
        // Always set loading to false when done
        this.loading = false;
      }
    },

    async login(credentials) {
      this.loading = true;
      this.error = null;
      this.user = null;

      try {
        // Make POST request to /auth/login
        this.isAuthenticated = false;
        const response = await api.post("/auth/login", credentials);

        // Store the JWT token
        this.token = response.data.access_token;
        localStorage.setItem("auth_token", this.token);

        // Mark as authenticated

        // Fetch user details
        // await this.fetchCurrentUser()

        this.user = response.data;
        console.log(this.user);
        this.isAuthenticated = true;
      } catch (error) {
        this.error = error.response?.data?.message || "Login failed";
        throw error;
      } finally {
        this.loading = false;
      }
    },

    async fetchCurrentUser() {
      try {
        const response = await api.get("/users/me");

        // Store user information
        this.user = response.data;
      } catch (error) {
        // If this fails, the token is probably invalid
        // Log them out
        //this.logout()
        throw error;
      }
    },

    // Add to your auth store actions
    async updateProfile(userData) {
      this.loading = true;
      this.error = null;

      try {
        const response = await api.put("/users/me", userData);

        // Update user in state
        this.user.user = { ...this.user.user, ...response.data };

        return response.data;
      } catch (error) {
        this.error = error.response?.data?.error || "Failed to update profile";
        throw error;
      } finally {
        this.loading = false;
      }
    },

    async changePassword(passwordData) {
      this.loading = true;
      this.error = null;

      try {
        const response = await api.put("/users/me/password", passwordData);
        return response.data;
      } catch (error) {
        this.error = error.response?.data?.error || "Failed to change password";
        throw error;
      } finally {
        this.loading = false;
      }
    },

    logout() {
      // Clear all state
      this.token = null;
      this.user = null;
      this.isAuthenticated = false;
      this.error = null;

      // Remove token from localStorage
      localStorage.removeItem("auth_token");
    },

    clearError() {
      this.error = null;
    },
  },
  persist: true,
});
