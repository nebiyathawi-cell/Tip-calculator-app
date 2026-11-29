import { useState } from "react";
import InputSection from "./InputSection";

import ResultsSection from "./ResultsSection";

function Calculator() {
  const [bill, setBill] = useState(0);
  const [tipPercentage, setTipPercentage] = useState(0);
  const [people, setPeople] = useState(1);
  const tipAmount = people > 0 ? (bill * (tipPercentage / 100)) / people : 0;
  const totalAmount =
    people > 0 ? (bill + bill * (tipPercentage / 100)) / people : 0;
  function handleReset() {
    setBill(0);
    setTipPercentage(0);
    setPeople(1);
  }

  return (
   <section className="m-auto grid w-full max-w-4xl grid-cols-1 gap-8 rounded-3xl bg-white p-6 shadow-xl md:grid-cols-2 md:p-8">
      <InputSection
        bill={bill}
        setBill={setBill}
        tipPercentage={tipPercentage}
        setTipPercentage={setTipPercentage}
        people={people}
        setPeople={setPeople}
      />
      <ResultsSection
        tipAmount={tipAmount}
        totalAmount={totalAmount}
        handleReset={handleReset}
      />
    </section>
  );
}

export default Calculator;
