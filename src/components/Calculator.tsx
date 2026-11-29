import { useState } from "react";
import InputSection from "./InputSection";
import ResetButton from "./ResetButton";
import ResultsSection from "./ResultsSection";
import TipAmount from "./TipAmount";
import TotalAmount from "./TotalAmount";

function Calculator() {
  const [bill, setBill] = useState(0);
  const [tipPercentage, setTipPercentage] = useState(0);
  const [people, setPeople] = useState(1);
 
  return (
    <section>
      <h2>Calculator</h2>
      <InputSection bill={bill} setBill={setBill} /> 
      <ResultsSection />
      <TipAmount />
      <TotalAmount />
      <ResetButton />
    </section>
  );
}

export default Calculator;
