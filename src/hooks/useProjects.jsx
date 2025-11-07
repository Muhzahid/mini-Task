import { useState } from "react";
import { projects as mockData } from "../mockData";

export function useProjects() {
  const [data] = useState(mockData);

const getProjectById = (id) => data.find((p) => p.id == id);


  return { data, getProjectById };
}
