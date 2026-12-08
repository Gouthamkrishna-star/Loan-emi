import React , { useMemo, useState } from 'react';

const currency = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
});

function calculateEmi(principal, annualRate, years) {
  const months = years * 12;
  const monthlyRate = annualRate / 12 / 100;

  // At 0% interest, the principal is simply split across all months.
  const emi = monthlyRate === 0
    ? principal / months
    : principal * monthlyRate * (1 + monthlyRate) ** months /
      ((1 + monthlyRate) ** months - 1);

  const totalPayment = emi * months;
  return { emi, totalInterest: totalPayment - principal, totalPayment };
}

export default function LoanEmiCalculator() {
  const [amount, setAmount] = useState('1000000');
  const [rate, setRate] = useState('8.5');
  const [tenure, setTenure] = useState('20');
  const [attempted, setAttempted] = useState(false);

  const values = { amount, rate, tenure };
  const errors = {
    amount: !amount.trim() || !Number.isFinite(Number(amount)) ||
      Number(amount) <= 0 ? 'Enter a loan amount greater than 0.' : '',
    rate: !rate.trim() || !Number.isFinite(Number(rate)) ||
      Number(rate) < 0 || Number(rate) > 100 ? 'Enter a rate from 0% to 100%.' : '',
    tenure: !tenure.trim() || !Number.isInteger(Number(tenure)) ||
      Number(tenure) <= 0 || Number(tenure) > 50
      ? 'Enter a whole number of years (1–50).' : '',
  };

  const valid = Object.values(errors).every((error) => !error);
  const result = useMemo(() => {
    if (!valid) return null;
    return calculateEmi(Number(amount), Number(rate), Number(tenure));
  }, [amount, rate, tenure, valid]);

  function update(setter) {
    return (event) => setter(event.target.value);
  }

  function handleSubmit(event) {
    event.preventDefault();
    setAttempted(true);
  }

  return (
    <main className="page-shell">
      <section className="calculator" aria-labelledby="page-title">
        <div className="intro">
          <span className="eyebrow">PLAN WITH CONFIDENCE</span>
          <h1 id="page-title">Loan EMI Calculator</h1>
          <p>Estimate your monthly payment and understand the total cost of your loan.</p>
        </div>

        <div className="calculator-grid">
          <form className="form-panel" onSubmit={handleSubmit} noValidate>
            <div className="panel-heading">
              <h2>Loan details</h2>
              <span>All fields required</span>
            </div>

            <label htmlFor="amount">Loan amount (₹)</label>
            <div className="input-wrap">
              <span aria-hidden="true">₹</span>
              <input
                id="amount"
                type="number"
                min="1"
                step="1000"
                inputMode="decimal"
                value={amount}
                onChange={update(setAmount)}
                aria-invalid={attempted && Boolean(errors.amount)}
                aria-describedby={attempted && errors.amount ? 'amount-error' : undefined}
              />
            </div>
            {attempted && errors.amount && <p className="error" id="amount-error">{errors.amount}</p>}

            <label htmlFor="rate">Annual interest rate (%)</label>
            <div className="input-wrap">
              <input
                id="rate"
                type="number"
                min="0"
                max="100"
                step="0.01"
                inputMode="decimal"
                value={rate}
                onChange={update(setRate)}
                aria-invalid={attempted && Boolean(errors.rate)}
                aria-describedby={attempted && errors.rate ? 'rate-error' : undefined}
              />
              <span aria-hidden="true">%</span>
            </div>
            {attempted && errors.rate && <p className="error" id="rate-error">{errors.rate}</p>}

            <label htmlFor="tenure">Loan tenure (years)</label>
            <div className="input-wrap">
              <input
                id="tenure"
                type="number"
                min="1"
                max="50"
                step="1"
                inputMode="numeric"
                value={tenure}
                onChange={update(setTenure)}
                aria-invalid={attempted && Boolean(errors.tenure)}
                aria-describedby={attempted && errors.tenure ? 'tenure-error' : undefined}
              />
              <span>years</span>
            </div>
            {attempted && errors.tenure && <p className="error" id="tenure-error">{errors.tenure}</p>}

            <button className="calculate-button" type="submit">Calculate EMI</button>
            <p className="helper">Change any value to update the estimate automatically.</p>
          </form>

          <section className="results-panel" aria-live="polite" aria-label="Loan estimate">
            <div className="result-topline">
              <span className="result-label">YOUR MONTHLY EMI</span>
              <span className="result-icon" aria-hidden="true">↗</span>
            </div>
            {result ? (
              <>
                <p className="emi-value">{currency.format(result.emi)}</p>
                <p className="result-subtitle">Estimated fixed monthly payment</p>
                <div className="result-divider" />
                <div className="metric">
                  <span>Total interest</span>
                  <strong>{currency.format(result.totalInterest)}</strong>
                </div>
                <div className="metric">
                  <span>Total amount payable</span>
                  <strong>{currency.format(result.totalPayment)}</strong>
                </div>
                <div className="metric">
                  <span>Number of payments</span>
                  <strong>{Number(tenure) * 12}</strong>
                </div>
                <div className="breakdown" aria-label="Principal and interest breakdown">
                  <div className="breakdown-bar">
                    <span style={{ width: `${Number(amount) / result.totalPayment * 100}%` }} />
                  </div>
                  <div className="legend">
                    <span><i className="principal-dot" /> Principal</span>
                    <span><i className="interest-dot" /> Interest</span>
                  </div>
                </div>
              </>
            ) : (
              <div className="invalid-state">
                <p className="emi-value">—</p>
                <p>Enter valid loan details to see your estimate.</p>
              </div>
            )}
          </section>
        </div>
        <p className="disclaimer">This calculator provides an estimate for planning purposes. Actual EMI may vary based on lender fees, rate type, and repayment terms.</p>
      </section>
    </main>
  );
}
