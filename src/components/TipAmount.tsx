type TipAmountProps = {
  amount: number;
};




function TipAmount({ amount }: TipAmountProps)  {
  return (
    <div>
      <h2>TipAmount</h2>
      <p>/person</p>
      <p>$0.00</p>
      </div>
  )
}

export default TipAmount