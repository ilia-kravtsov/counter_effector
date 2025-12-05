import CounterDisplay from "./CounterDisplay";
import CounterControls from "./CounterControls";
import StepInput from "./StepInput";
import LastUpdated from "./LastUpdated";

export default function App() {
  return (
    <div>
      <header>
        <h1>Counter — Effector variant</h1>
        <p>Minimal playground for comparing UI state managers</p>
      </header>

      <main>
        <CounterDisplay />
        <CounterControls />
        <StepInput />
        <LastUpdated />
      </main>

      <footer>
        Effector implementation. UI is intentionally minimal.
      </footer>
    </div>
  );
}
