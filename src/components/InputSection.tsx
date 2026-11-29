import BillInput from "./BillInput";
import TipSelector from "./TipSelector";
import PeopleInput from "./PeopleInput";
   type InputSectionProps = {
    bill: number; 
    setBill:  (value:number) =>  void;
    tipPercentage:number;
    setTipPercentage:(value:number) => void;
    people: number;
setPeople: (value: number) => void;
  };

function InputSection({
  bill,
  setBill,
  tipPercentage,
  setTipPercentage,
  people,
  setPeople
}: InputSectionProps) {
  
 
  return (
    <section className="flex flex-col gap-8">
      <BillInput bill={bill}
  setBill={setBill}
      />
      <TipSelector
  tipPercentage={tipPercentage}
  setTipPercentage={setTipPercentage}
/>
      <PeopleInput
  people={people}
  setPeople={setPeople}
/>
      
    </section>
  );
}

export default InputSection;