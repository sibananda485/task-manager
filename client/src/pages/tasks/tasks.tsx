import { columns } from "./columns";
import { DataTable } from "./data-table";
import { UserNav } from "./user-nav";
import axios from "axios";
import { BASE_URL } from "@/constant";
import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { Loader } from "lucide-react";
import type { PaginationState } from "@tanstack/react-table";
import { useState } from "react";
import { ModeToggle } from "@/components/mode-toggle";
async function fetchTasks(pagination: PaginationState) {
  const { data } = await axios.get(
    BASE_URL +
      `/tasks?pageIndex=${pagination.pageIndex}&pageSize=${pagination.pageSize}`
  );
  return data;
}

export default function Tasks() {
  const [pagination, setPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 5,
  });
  const { isPending, isFetching, error, data } = useQuery({
    queryKey: ["tasks", pagination],
    queryFn: () => fetchTasks(pagination),
    placeholderData: keepPreviousData,
  });

  if (isPending) return <Loader className="animate-spin mx-auto mt-24" />;

  if (error) return "An error has occurred: " + error.message;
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
            <ModeToggle />
          </div>
        </div>
        <DataTable
          data={data.entity || []}
          rowCount={data.rowCount}
          columns={columns}
          pagination={pagination}
          setPagination={setPagination}
          loading={isFetching}
        />
      </div>
    </>
  );
}
