import { CircleDashed, Hourglass, CircleCheckBig } from "lucide-react";
export const statuses = [
  {
    value: "pending",
    label: "Pending",
    icon: CircleDashed,
  },
  {
    value: "in_progress",
    label: "In Progress",
    icon: Hourglass,
  },
  {
    value: "done",
    label: "Done",
    icon: CircleCheckBig,
  },
];
