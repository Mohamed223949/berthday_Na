import React from "react";

export default class Compteur extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      debut: props.debut,
      fin: props.fin,
      pas: props.pas,
      compteur: props.debut,
      resultat: ""
    };

    this.Inisialser = this.Inisialser.bind(this);
    this.Jouer = this.Jouer.bind(this);
  }

  Inisialser() {
    this.setState({ compteur: this.state.debut });
    this.setState({compteur:this.state.fin })
    this.setState({compteur:this.state.resultat })
  }

  Jouer() {
    if (this.state.compteur + this.state.pas < this.state.fin) {
      this.setState((State) => ({
        compteur: State.compteur + State.pas
      }));
    } else {
      this.setState({ compteur: this.state.fin });
      this.setState ({resultat: "le compteur est arrivé à la fin"})
    }
  }

  render() {
    return (
      <div>
        <h1>compesent compteur</h1>
        <ul>
          <li>
            <h3>pas: {this.state.pas}</h3>
            <h3>debut: {this.state.debut}</h3>
            <h3>fin: {this.state.fin}</h3>
            
          </li>
        </ul>

        <button onClick={this.Jouer}>jouer</button>
        <button onClick={this.Inisialser}>initialiser</button>
        if{this.state.compteur === this.state.fin}(
        <h3>compteur: {this.state.compteur}</h3>)
        else(
             {this.state.resultat}
        )
      </div>
    );
  }
}

        