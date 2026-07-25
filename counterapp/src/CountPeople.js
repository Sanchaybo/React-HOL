import React, { Component } from 'react';

export class CountPeople extends Component {
  constructor() {
    super();
    this.state = {
      entrycount: 0,
      exitcount: 0,
      c: 0
    };
  }

  updateEntry = () => {
    this.setState((prevState) => ({
      entrycount: prevState.entrycount + 1
    }));
  };

  updateExit = () => {
    this.setState((prevState) => ({
      exitcount: prevState.exitcount + 1
    }));
  };

  render() {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', gap: '50px', marginTop: '100px' }}>
        <div>
          <button 
            onClick={this.updateEntry} 
            style={{ backgroundColor: '#90ee90', border: '1px solid black', padding: '2px 8px', marginRight: '5px' }}
          >
            Login
          </button>
          <span>{this.state.entrycount} People Entered!!!</span>
        </div>
        <div>
          <button 
            onClick={this.updateExit} 
            style={{ backgroundColor: '#90ee90', border: '1px solid black', padding: '2px 8px', marginRight: '5px' }}
          >
            Exit
          </button>
          <span>{this.state.exitcount} People Left!!!</span>
        </div>
      </div>
    );
  }
}