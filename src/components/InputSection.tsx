import BillInput from "./BillInput";
import TipSelector from "./TipSelector";
import PeopleInput from "./PeopleInput";
   type InputSectionProps = {
    bill: number; 
    setBill:  (value:number) =>  void
  }

function InputSection({ bill,setBill }:
  Inout 
) {
  return (
    <section>
      <BillInput />
      <TipSelector />
      <PeopleInput />
      
    </section>
  );
}

export default InputSection;