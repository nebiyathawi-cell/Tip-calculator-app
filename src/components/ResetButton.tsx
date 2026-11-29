type ResetButtonProps = {
  handleReset: () => void;
};

function ResetButton({ handleReset }: ResetButtonProps) {
  return (
    <button type="button" onClick={handleReset}>
      RESET
    </button>
  );
}

export default ResetButton;