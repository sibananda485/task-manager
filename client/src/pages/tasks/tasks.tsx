import { useEffect, useState } from "react";
import { columns } from "./columns";
import { DataTable } from "./data-table";
import { UserNav } from "./user-nav";
import axios from "axios";
import { BASE_URL } from "@/constant";

export default function Tasks() {
  const [tasks, setTasks] = useState([]);
  useEffect(() => {
    async function fetchTasks() {
      const { data } = await axios.get(BASE_URL + "/tasks");
      setTasks(data);
    }
    fetchTasks();
  }, []);
  return (
    <>
      <div className="hidden h-full flex-1 flex-col space-y-8 p-8 md:flex">
        <div className="flex items-center justify-between space-y-2">
          <div>
            <h2 className="text-2xl font-bold tracking-tight">Tasks!</h2>
            <p className="text-muted-foreground">Here&apos;s a list of task!</p>
          </div>
          <div className="flex items-center space-x-2">
            <UserNav />
          </div>
        </div>
        <DataTable data={tasks || []} columns={columns} />
      </div>
    </>
  );
}
