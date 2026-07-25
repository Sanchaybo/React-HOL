import React, { Component } from 'react';

export class Cart extends Component {
  render() {
    return (
      <table border="1" cellPadding="5" style={{ margin: '0 auto', borderCollapse: 'collapse' }}>
        <thead>
          <tr>
            <th style={{ color: 'green' }}>Name</th>
            <th style={{ color: 'green' }}>Price</th>
          </tr>
        </thead>
        <tbody>
          {this.props.item.map((item, index) => (
            <tr key={index}>
              <td style={{ color: 'green' }}>{item.itemname}</td>
              <td style={{ color: 'green' }}>{item.price}</td>
            </tr>
          ))}
        </tbody>
      </table>
    );
  }
}