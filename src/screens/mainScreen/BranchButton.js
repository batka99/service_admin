// BranchButton.js
import React from 'react';

const BranchButton = ({ num, onClick }) => (
  <button
    onClick={() => onClick(num)}
    className="btn btn-primary m-1"
  >
    Branch {num}
  </button>
);

export default BranchButton;
