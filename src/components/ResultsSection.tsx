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
    <section className="flex flex-col justify-between rounded-2xl bg-[#00494d] p-6 text-white md:p-8">
      <h2>Results</h2>

      <TipAmount amount={tipAmount} />
      <TotalAmount amount={totalAmount} />
      <ResetButton handleReset={handleReset} />
    </section>
  );
}

export default ResultsSection;
