import { useQuery } from "@tanstack/react-query";
import api from "../services/api";

const fetchEmployees = async () => {
  const response = await api.get("/users");
  return response.data.users;
};

export const useEmployees = () => {
  return useQuery({
    queryKey: ["employees"],
    queryFn: fetchEmployees,
  });
};