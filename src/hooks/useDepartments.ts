import { useQuery } from "@tanstack/react-query";
import api from "../services/api";

const fetchDepartments = async () => {
  const response = await api.get("/users");
  const users = response.data.users;

  const departments = [
    ...new Set(users.map((user: any) => user.company.department)),
  ];

  return departments;
};

export const useDepartments = () => {
  return useQuery({
    queryKey: ["departments"],
    queryFn: fetchDepartments,
  });
};