import { useUnit } from "effector-react";
import { $step, increment, decrement, reset } from "../state/counter/counter.store";

export default function CounterControls() {
  const step = useUnit($step);
  const inc = useUnit(increment);
  const dec = useUnit(decrement);
  const rst = useUnit(reset);

  return (
    <div>
      <button onClick={() => inc(step)}>Increment</button>
      <button onClick={() => dec(step)}>Decrement</button>
      <button onClick={() => rst()}>Reset</button>
    </div>
  );
}
