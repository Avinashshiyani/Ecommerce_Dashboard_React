export const getSession = () => {
  const session = JSON.parse(localStorage.getItem("session"));
  if (!session) return null;

  if (Date.now() > session.expiry) {
    localStorage.removeItem("session");
    return null;
  }

  return session;
};

export const getRemainingTime = () => {
  const session = getSession();
  if (!session) return 0;

  return Math.max(0, session.expiry - Date.now());
};
