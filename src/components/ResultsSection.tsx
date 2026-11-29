import TipAmount from "./TipAmount";
import TotalAmount from "./TotalAmount";
import ResetButton from "./ResetButton";
 type ResultsSectionProps = {
  tipAmount: number;
  totalAmount: number;
};



function ResultsSection({ tipAmount, totalAmount }: ResultsSectionProps) {
  return (
    <section>
      <h2>Results</h2>

      <TipAmount amount={tipAmount} />
      <TotalAmount amount={totalAmount} />
      <ResetButton />
    </section>
  );
}

export default ResultsSection