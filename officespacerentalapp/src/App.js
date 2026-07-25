import React from 'react';
import officeImg from './office.jpg'; // Include a standard office image in src/

function App() {
  const element = "Office Space";
  const sr = officeImg;
  const jsxatt = <img src={sr} width="25%" height="25%" alt="Office Space" />;
  const ItemName = { Name: "DBS", Rent: 50000, Address: 'Chennai' };

  const rentStyle = {
    color: ItemName.Rent <= 60000 ? 'red' : 'green'
  };

  return (
    <div style={{ textAlign: 'center', marginTop: '40px' }}>
      <h1>{element}, at Affordable Range</h1>
      {jsxatt}
      <h1>Name: {ItemName.Name}</h1>
      <h3 style={rentStyle}>Rent: Rs. {ItemName.Rent}</h3>
      <h3>Address: {ItemName.Address}</h3>
    </div>
  );
}

export default App;