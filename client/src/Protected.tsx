import { useStore } from "./store/store";
import { Navigate } from "react-router-dom";

export default function Protected({ children }: { children: React.ReactNode }) {
  const user = useStore((state) => state.user);

  if (user) {
    return <>{children}</>;
  } else {
    return <Navigate to={"/"} />;
  }
}
