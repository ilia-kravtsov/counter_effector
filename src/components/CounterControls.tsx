import { useUnit } from "effector-react";
import { $step, increment, decrement, reset } from "../state/counter/counter.store";

export default function CounterControls() {
  const step = useUnit($step);
  const inc = useUnit(increment);
  const dec = useUnit(decrement);
  const rst = useUnit(reset);

  const handleIncrement = () => {
    inc(step);
  };

  const handleDecrement = () => {
    dec(step);
  };

  const handleReset = () => {
    rst();
  };

  return (
    <div>
      <button onClick={handleIncrement}>Increment</button>
      <button onClick={handleDecrement}>Decrement</button>
      <button onClick={handleReset}>Reset</button>
    </div>
  );
}
