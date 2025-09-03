import React, { useState } from "react";
import "./Counter.css";

const Counter = () => {
  const [balance, setBalance] = useState(5000);
  const [value, setValue] = useState();
  const [select, setSelect] = useState();
  const [history, setHistory] = useState([]);
  const handlePlus = () => {
    setBalance((prev) => prev + value);
  };
  
  const handleMinus = () => {
    setBalance((prev) => prev - value);
    setHistory(prev => [...prev,{type:true, target:select , amount : value,
      date: new Date().toLocaleString(
        "hy-AM" , {timeZone: "Asia/Yerevan"}
      )
    }])
  };
  return (
    <div className="container">
      <div className="bank">
        <h3 className="user">Areg Vardanyan</h3>
        <h1 className="balance">
          {balance}
          <span>&#1423;</span>
        </h1>
        <div className="select_group">

        <input
          type="text"
          value={value}
          onChange={(e) => setValue(+e.target.value)}
          className="input"
          placeholder="Enter amount"
          />
        <select
          className="select"
          value={select}
          onChange={(e) => setSelect(e.target.value)}>
          <option value="ChatGpt Plus">ChatGpt Plus</option>
          <option value="Telegram Premium">Telegram Premium</option>
          <option value="Chess.com Platinum">Chess.com Platinum</option>
          <option value="Yandex Plus">Yandex Plus</option>
        </select>
       
            </div>
        <div className="btn_group">
          <button onClick={handlePlus} className="btn plus">
            Deposit
          </button>
          <button onClick={handleMinus} className="btn minus">
            Whithdraw
          </button>
        </div>
      </div>
      <div className="history">
        {history.map((h) => {
          return (
            <div className="item">
              <time datetime="2025-09-01" className="date">
                {new Date().toLocaleString()}
              </time>
              <div className="target">{h.target}</div>
              <div className={`amount ${h.type ? "plus" : "minus"}`}>
                {h.type ? "+" : "-"}{h.amount}&#1423;
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Counter;
