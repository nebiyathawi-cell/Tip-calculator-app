type TotalAmountProps = {
  amount: number;
};

function TotalAmount({ amount }: TotalAmountProps) {
  return (
    <div className="mb-6 flex items-center justify-between">
      <div>
        <h2 className="text-sm font-bold text-white">Total</h2>
        <p className="text-xs text-gray-400">/ person</p>
      </div>
      <p className="text-3xl font-bold text-[#26c0ab]">
        ${amount.toFixed(2)}
      </p>
    </div>
  );
}

export default TotalAmount;