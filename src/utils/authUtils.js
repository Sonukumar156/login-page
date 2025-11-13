export const authUtils = {
  
  setUser: (userData) => {
    localStorage.setItem("user", JSON.stringify(userData));
  },


  getUser: () => {
    const user = localStorage.getItem("user");
    return user ? JSON.parse(user) : null;
  },

 
  removeUser: () => {
    localStorage.removeItem("user");
  },

  
  isAuthenticated: () => {
    return !!localStorage.getItem("user");
  },

 
  validateEmail: (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  },

 
  validatePassword: (password) => {
    return password.length >= 4;
  }
};