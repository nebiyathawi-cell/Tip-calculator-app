
type TotalAmountProps = {
  amount: number;
};


function TotalAmount({ amount }: TotalAmountProps){
    return <div>
<h2>TotalAmount</h2>
      <p>/ person</p>
      <p>${amount.toFixed(2)}</p>

    </div>
}
export default TotalAmount