// IncomeCard.js
import React from 'react';

const IncomeCard = ({ title, count, income, color, icon }) => (
  <div className="col-lg-4 col-4">
    <div className={`small-box ${color}`}>
      <div className="inner">
        <h3>{count}</h3>
        <p>{title}</p>
        <h5>Income: {income}₮</h5>
      </div>
      <div className="icon">
        <i className={icon} />
      </div>
    </div>
  </div>
);

export default IncomeCard;
