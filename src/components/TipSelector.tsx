
type TipSelectorProps = {
  tipPercentage: number;
  setTipPercentage: (value: number) => void;
};
function TipSelector({ tipPercentage, setTipPercentage }: TipSelectorProps) {
  return (
  <div className="flex flex-col gap-3">
    <label className="font-bold text-[#5e7a7d]">
      Select Tip %
    </label>

    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
      {[5, 10, 15, 25, 50].map((tip) => (
        <button
          key={tip}
          type="button"
          onClick={() => setTipPercentage(tip)}
          className={`rounded-md py-2 text-xl font-bold transition ${
            tipPercentage === tip
              ? "bg-[#26c0ab] text-[#00494d]"
              : "bg-[#00494d] text-white hover:bg-[#9fe8df] hover:text-[#00494d]"
          }`}
        >
          {tip}%
        </button>
      ))}

      <input
        type="number"
        placeholder="Custom"
        value={tipPercentage === 0 ? "" : tipPercentage}
        onChange={(event) => setTipPercentage(Number(event.target.value))}
        className="min-w-0 cursor-pointer rounded-md bg-[#f3f8fb] px-2 py-2 text-center font-bold text-[#00494d] outline-none focus:ring-2 focus:ring-[#26c0ab]"
      />
    </div>
  </div>
);
}

export default TipSelector