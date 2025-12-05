import { useUnit } from "effector-react";
import { $step, setStep } from "../state/counter/counter.store";

export default function StepInput() {
  const [step, updateStep] = useUnit([$step, setStep]);

  return (
    <input
      type="number"
      value={step}
      onChange={(e) => updateStep(Number(e.target.value))}
    />
  );
}
