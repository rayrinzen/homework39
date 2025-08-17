import { useState } from 'react'
import viteLogo from '/vite.svg'
import './App.css'

import StatefulCounter from "./components/StatefulCounter";
import Greeting from "./components/StatelessGreeting";

export default function App() {
  return (
    <div>
      <h1>Компоненти React</h1>

      <section>
        <h2>Stateful</h2>
        <StatefulCounter />
      </section>

      <section>
        <h2>Stateless</h2>
        <Greeting name="Hillel" />
      </section>
    </div>
  );
}