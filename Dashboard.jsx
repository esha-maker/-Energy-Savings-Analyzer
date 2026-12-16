import React from 'react';

function Dashboard({ totalKwh, totalCost, wasteDays }) {
  return (
    <div>
      <h1>Energy Dashboard</h1>
      <p>Total Usage: {totalKwh} kWh</p>
      <p>Total Cost: ${totalCost}</p>
      <p>Waste Days: {wasteDays}</p>
      <button>Ask AI: How to Save?</button>
    </div>
  );
}
export default Dashboard;
