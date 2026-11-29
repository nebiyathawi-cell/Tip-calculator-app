import TipAmount from "./TipAmount";
import TotalAmount from "./TotalAmount";
import ResetButton from "./ResetButton";
 type ResultsSectionProps = {
  tipAmount: number;
  totalAmount: number;
  handleReset: () => void;
};



function ResultsSection({
  tipAmount,
  totalAmount,
  handleReset,
}: ResultsSectionProps) {
  return (
    <section>
      <h2>Results</h2>

      <TipAmount amount={tipAmount} />
      <TotalAmount amount={totalAmount} />
      <ResetButton handleReset ={handleReset}/>
    </section>
  );
}

export default ResultsSection