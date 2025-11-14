import api from "../api/axios";

const encodePassword = (password) => {
  return btoa(unescape(encodeURIComponent(password)));
};

export const authServices = {
  login: async (email, password) => {
    try {
      const encodedPassword = encodePassword(password);

      const response = await api.post("/user/login", {
        user: {
          email: email,
          password: encodedPassword,
        },
      });

      console.log("LOGIN API RESPONSE ===>", response.data);
      return response.data;

    } catch (error) {
      console.error("LOGIN ERROR:", error.response?.data || error);
      throw error;
    }
  },

  googleLogin: async (credentialResponse) => {
    try {
      const response = await api.post("/auth/google-login", {
        token: credentialResponse.credential,
      });

      return response.data;

    } catch (error) {
      console.error("GOOGLE LOGIN ERROR:", error);
      throw error;
    }
  },

  microsoftLogin: async (data) => {
    try {
      const response = await api.post("/auth/microsoft-login", {
        token: data.token,
      });

      return response.data;

    } catch (error) {
      console.error("MICROSOFT LOGIN ERROR:", error);
      throw error;
    }
  },
};

export default authServices;
