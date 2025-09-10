import { Check, X, CircleDashed } from "lucide-react";
export const statuses = [
  {
    value: "pending",
    label: "Pending",
    icon: CircleDashed,
  },
  {
    value: "in_progress",
    label: "In Progress",
    icon: Check,
  },
  {
    value: "done",
    label: "Done",
    icon: X,
  },
];
