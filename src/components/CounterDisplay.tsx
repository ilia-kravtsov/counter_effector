import { useUnit } from "effector-react";
import { $count } from "../state/counter/counter.store";

export default function CounterDisplay() {
  const count = useUnit($count);
  return <div>{count}</div>;
}
