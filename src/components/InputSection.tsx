import BillInput from "./BillInput";
import TipSelector from "./TipSelector";
import PeopleInput from "./PeopleInput";
   type InputSectionProps = {
    bill: number; 
    setBill:  (value:number) =>  void;
    tipPercentage:number;
    setTipPercentage:(value:number) => void;
  };

function InputSection({
  bill,
  setBill,
  tipPercentage,
  setTipPercentage,
}: InputSectionProps) {
  
 
  return (
    <section>
      <BillInput bill={bill}
  setBill={setBill}
      />
      <TipSelector
  tipPercentage={tipPercentage}
  setTipPercentage={setTipPercentage}
/>
      <PeopleInput />
      
    </section>
  );
}

export default InputSection;