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
  const tipAmount = people > 0 ? (bill * (tipPercentage / 100)) / people : 0;
  const totalAmount =
    people > 0 ? (bill + bill * (tipPercentage / 100)) / people : 0;

  return (
    <section>
      <h2>Calculator</h2>
      <InputSection
        bill={bill}
        setBill={setBill}
        tipPercentage={tipPercentage}
        setTipPercentage={setTipPercentage}
        people={people}
        setPeople={setPeople}
      />

      <ResultsSection tipAmount={tipAmount} totalAmount={totalAmount} handleReset={handleReset} />
    </section>
  );
}

function handleReset() {
  setBill(0);
  setTipPercentage(0);
  setPeople(1);
}

export default Calculator;
