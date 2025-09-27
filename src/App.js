import React, { useState } from "react";

export default function FeesBillCalculator() {
  const [tuitionFee, setTuitionFee] = useState(0);
  const [standard, setStandard] = useState("");
  const [paymentDate, setPaymentDate] = useState("");
  const [lastDate, setLastDate] = useState("");

  const [hostelFee, setHostelFee] = useState(0);
  const [dressFee, setDressFee] = useState(0);
  const [activityFee, setActivityFee] = useState(0);
  const [totalFee, setTotalFee] = useState(0);

  const [discount, setDiscount] = useState(0);
  const [finalFee, setFinalFee] = useState(0);

  const [fine, setFine] = useState(0);
  const [finalBill, setFinalBill] = useState(0);

  const calculateFees = () => {
    let dFee = 0, hFee = 0;

    if (standard >= 1 && standard <= 3) {
      dFee = 3000;
      hFee = 5000;
    } else if (standard >= 4 && standard <= 6) {
      dFee = 5000;
      hFee = 8000;
    } else {
      dFee = 10000;
      hFee = 10000;
    }

    const aFee = tuitionFee * 0.1;
    const total = parseInt(tuitionFee) + dFee + hFee + aFee;

    setDressFee(dFee);
    setHostelFee(hFee);
    setActivityFee(aFee);
    setTotalFee(total);
    setFinalFee(total);
  };
  const checkDiscount = () => {
    let discPercent = 0;

    if (totalFee >= 1000 && totalFee <= 4000) discPercent = 5;
    else if (totalFee <= 6000) discPercent = 12;
    else if (totalFee <= 8000) discPercent = 17;
    else if (totalFee <= 40000) discPercent = 21;

    const discAmount = (totalFee * discPercent) / 100;
    const bill = totalFee - discAmount;

    setDiscount(discAmount);
    setFinalFee(bill);
  };
  const checkPayment = () => {
    const pDate = new Date(paymentDate);
    const lDate = new Date(lastDate);

    if (pDate < lDate) {
      alert("Payment date should be greater than last date of payment!");
      return;
    }

    const diffTime = pDate - lDate;
    const diffDays = diffTime / (1000 * 3600 * 24);

    let finePercent = 0;
    if (diffDays < 30) finePercent = 6;
    else if (diffDays <= 60) finePercent = 12;
    else finePercent = 21;

    const fineAmt = (finalFee * finePercent) / 100;
    const totalBill = finalFee + fineAmt;

    setFine(fineAmt);
    setFinalBill(totalBill);
  };

  return (
    <div style={{ margin: "20px", fontFamily: "Arial" }}>
      <h2>Fees Bill Calculator</h2>

      <label>Tuition Fee: </label>
      <input
        type="number"
        value={tuitionFee}
        onChange={(e) => setTuitionFee(e.target.value)}
      />
      <br /><br />

      <label>Standard: </label>
      <input
        type="number"
        value={standard}
        onChange={(e) => setStandard(e.target.value)}
      />
      <br /><br />

      <label>Payment Date: </label>
      <input
        type="date"
        value={paymentDate}
        onChange={(e) => setPaymentDate(e.target.value)}
      />
      <br /><br />

      <label>Last Date of Payment: </label>
      <input
        type="date"
        value={lastDate}
        onChange={(e) => setLastDate(e.target.value)}
      />
      <br /><br />

      <button onClick={calculateFees}>Calculate Fees</button>
      <button onClick={checkDiscount}>Check Discount</button>
      <button onClick={checkPayment}>Check Payment</button>

      <h3>Result:</h3>
      <p>Tuition Fee: {tuitionFee}</p>
      <p>Dress Fee: {dressFee}</p>
      <p>Hostel Fee: {hostelFee}</p>
      <p>Activity Fee: {activityFee}</p>
      <p><b>Total Fee: {totalFee}</b></p>

      <p>Discount: {discount}</p>
      <p>Fee after Discount: {finalFee}</p>

      <p>Fine: {fine}</p>
      <p><b>Final Bill Amount: {finalBill}</b></p>
    </div>
  );
}
