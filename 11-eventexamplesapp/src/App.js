import React, { Component } from "react";

class App extends Component {
  state = { counter: 0, message: "", rupees: "", euro: "" };

  increment = () => {
    this.setState(
      prev => ({ counter: prev.counter + 1 }),
      () => this.sayHello()
    );
  };

  decrement = () => this.setState(prev => ({ counter: prev.counter - 1 }));

  sayHello = () => this.setState({ message: "Hello! The counter was increased." });

  sayWelcome = message => this.setState({ message });

  onPress = event => {
    this.setState({ message: "I was clicked" });
    console.log("Synthetic event:", event.type);
  };

  handleSubmit = event => {
    event.preventDefault();
    const rupees = parseFloat(this.state.rupees);
    this.setState({
      euro: Number.isNaN(rupees) ? "Enter a valid amount" : (rupees / 90).toFixed(2)
    });
  };

  render() {
    return (
      <div style={{ textAlign: "center", padding: 30 }}>
        <h1>React Event Examples</h1>
        <h2>Counter: {this.state.counter}</h2>
        <button onClick={this.increment}>Increment</button>
        <button onClick={this.decrement}>Decrement</button>
        <button onClick={() => this.sayWelcome("Welcome")}>Say Welcome</button>
        <button onClick={this.onPress}>OnPress</button>
        <p>{this.state.message}</p>
        <hr />
        <h2>Currency Converter</h2>
        <form onSubmit={this.handleSubmit}>
          <input type="number" placeholder="Indian Rupees"
            value={this.state.rupees}
            onChange={e => this.setState({ rupees: e.target.value })} />
          <button type="submit">Convert</button>
        </form>
        <h3>Euro: {this.state.euro}</h3>
      </div>
    );
  }
}
export default App;
