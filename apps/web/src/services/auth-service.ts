import REQUEST from "@repo/ui/lib/request";

const login = async (credentials: { email: string; password: string }) => {
  return REQUEST.post("/auth/login", credentials);
};

const userService = { 
    login
 };

export default userService;