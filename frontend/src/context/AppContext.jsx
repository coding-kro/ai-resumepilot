import axios from 'axios';
import { createContext, useContext, useEffect, useState } from 'react';
import toast, { Toaster } from 'react-hot-toast';

const AppContext = createContext();

const url = import.meta.env.VITE_BACKEND_URI;
console.log(url);

export const AppProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isAuth, setIsAuth] = useState(false);
  const [loading, setLoading] = useState(true);

  async function fetchUser() {
    try {
      const { data } = await axios.get(`${url}/api/user/me`, {
        withCredentials: true,
      });

      setUser(data);
      setIsAuth(true);
    } catch (error) {
      console.error('Error on fetchUser:', error);
      setUser(null);
      setIsAuth(false);
    } finally {
      setLoading(false);
    }
  }

  const logoutUser = async () => {
    try {
      await axios.post(`${url}/api/user/logout`, { withCredentials: true });
      setUser(null);
      setIsAuth(false);
      toast.success('Logged Out');
    } catch (error) {
      console.error(error);
      toast.error('Logout failed');
    }
  };

  useEffect(() => {
    fetchUser();
  }, []);

  return (
    <AppContext.Provider
      value={{
        user,
        setUser,
        isAuth,
        setIsAuth,
        loading,
        setLoading,
        logoutUser,
      }}
    >
      {children}
      <Toaster />
    </AppContext.Provider>
  );
};

export const useAppData = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppData must be used within AppProvider');
  }

  return context;
};
