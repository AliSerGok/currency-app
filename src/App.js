// `https://api.frankfurter.app/latest?amount=100&from=EUR&to=USD`

import { useEffect, useState } from "react";

const value = ["USD", "EUR", "CAD", "INR", "TRY"];
export default function App() {
  const [result, setResult] = useState(0);
  const [amount, setAmount] = useState(0);
  const [curFrom, setCurFrom] = useState(value[0]);
  const [curTo, setCurTo] = useState(value[0]);
  const [isLoading, setIsLoading] = useState(false);

  function handleChange(e) {
    console.log("value", e.target.value, typeof e.target.value);
    if (e.target.value === "") {
      setResult(0);
    }
    setAmount(e.target.value);
  }
  function handleValueChangeFrom(e) {
    setCurFrom(e.target.value);
  }
  function handleValueChangeTo(e) {
    setCurTo(e.target.value);
  }

  useEffect(
    function () {
      amount > 0 && setIsLoading(true);
      async function fetchCurrency() {
        const res = await fetch(
          `https://api.frankfurter.app/latest?amount=${amount}&from=${curFrom}&to=${curTo}`
        );
        const data = await res.json();

        console.log("data", data);
        if (data.message === "not found") {
          setResult(amount);
          setIsLoading(false);
        } else {
          setResult(data.rates[curTo]);
          setIsLoading(false);
          console.log(data.rates[curTo]);
        }
        //setResult(data.rates[curTo]);
      }

      if (amount > 0) {
        fetchCurrency();
      }
    },
    [amount, curFrom, curTo]
  );
  return (
    <div>
      <input type="text" onChange={handleChange} />
      <select onChange={handleValueChangeFrom} disabled={isLoading}>
        {value.map((value, i) => (
          <option value={value} key={i}>
            {value}
          </option>
        ))}
      </select>
      <select onChange={handleValueChangeTo} disabled={isLoading}>
        {value.map((value, i) => (
          <option value={value} key={i}>
            {value}
          </option>
        ))}
      </select>
      {isLoading ? (
        <p>Loading...</p>
      ) : (
        <p>
          {result} {curTo}
        </p>
      )}
    </div>
  );
}
