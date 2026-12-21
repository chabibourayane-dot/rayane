import { CounterDisplay } from "./components/CounterDisplay";
import { CounterInput } from "./components/CounterInput";
import { Switch } from "./components/Switch";
import { SystemOptions } from "./components/SystemOptions";
import { ExpenseTracker } from "./components/ExpenseTracker";
import Storage from "./components/Storage";
import { TextInput } from "./components/TextInput";
import "./App.css";

function App() {
  return (
    <main className="dashboard">
      <section className="card">
        <h2>Counter</h2>
        <CounterDisplay />
        <CounterInput />
      </section>

      <section className="card">
        <h2>Interrupteur</h2>
        <Switch />
      </section>

      <section className="card">
        <h2>Options système</h2>
        <SystemOptions />
      </section>

      <section className="card">
        <h2>Expense Tracker</h2>
        <ExpenseTracker />
      </section>

      <section className="card">
        <h2>Storage</h2>
        <Storage />
      </section>

      <section className="card">
        <h2>Saisie de texte (useState)</h2>
        <TextInput />
      </section>
    </main>
  );
}

export default App;