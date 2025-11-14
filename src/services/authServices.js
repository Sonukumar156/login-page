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

      return response.data;
    } catch (error) {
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
      throw error;
    }
  },
};

export default authServices;
