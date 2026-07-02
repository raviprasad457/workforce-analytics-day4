import { useQuery } from "@tanstack/react-query";
import api from "../services/api";

const fetchKPI = async () => {
  const response = await api.get("/users");
  const users = response.data.users;

  return {
    totalEmployees: users.length,
    totalDepartments: new Set(
      users.map((user: any) => user.company.department)
    ).size,
    averageAge: (
      users.reduce((sum: number, user: any) => sum + user.age, 0) /
      users.length
    ).toFixed(1),
  };
};

export const useKPI = () => {
  return useQuery({
    queryKey: ["kpi"],
    queryFn: fetchKPI,
  });
};