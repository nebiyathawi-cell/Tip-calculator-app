type ResetButtonProps = {
  handleReset: () => void;
};

function ResetButton({ handleReset }: ResetButtonProps) {
  return (
    <button
      type="button"
      onClick={handleReset}
      className="mt-auto w-full cursor-pointer rounded-md bg-[#26c0ab] py-3 font-bold uppercase text-[#00494d] transition hover:bg-[#9fe8df]"
    >
      Reset
    </button>
  );
}

export default ResetButton;