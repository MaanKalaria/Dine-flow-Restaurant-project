const response = await axios.post('http://localhost:3000/users/login', {
  UserName: '23010101415',
  Password: '23010101415@163'
});
const token = response.data.data.token;
localStorage.setItem('token', token);
export const login = async (UserName, Password) => {
  try {
    const response = await axios.post('http://localhost:3000/users/login', {
        UserName,
        Password
    });
    const token = response.data.data.token;
    localStorage.setItem('token', token);
    return token;
  } catch (error) {
    console.error('Login failed:', error);
    throw error;
  }
};

export const logout = () => {
  localStorage.removeItem('token');
};