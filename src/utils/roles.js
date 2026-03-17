export const getUserRole = () => {
  const user = JSON.parse(localStorage.getItem('user'));
  return user?.role;
};

export const hasRole = (allowedRoles) => {
  const role = getUserRole();
  return allowedRoles.includes(role);
};