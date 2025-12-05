import { useUnit } from "effector-react";
import { $lastUpdatedBy } from "../state/counter/counter.store";

export default function LastUpdated() {
  const lastUpdatedBy = useUnit($lastUpdatedBy);

  return <div>Last updated by: {lastUpdatedBy ?? "-"}</div>;
}
