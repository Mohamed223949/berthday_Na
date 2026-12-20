import React from "react";
import {useState} from "react";
function Formulaire() {
    const [matricule, setMatricule] = useState ('');
    const [nom,setNom]= useState('');
    const [prenom,setPrenom] =useState('');
    function handLechangeMatricule (event){
        setMatricule(event.target.value);
    }
    function handLechangeNom (event){
        setNom(event.target.value);
    }
    function handLechangePrenom (event){
        setPrenom(event.target.value);
    }
    function aficherInfo(event){
        event.preventDefault();
        return(
            <div>
        <h3>Matricule: {setMatricule.target.value}</h3>
        <h3>Nom: {setNom.target.value}</h3>
        <h3>Prénom: {setPrenom.target.value}</h3>);
        </div>)
    }
    
    return (
        <div style={{backgroundColor: 'pink',width: '400px'}}>
        <h1>composent Formulaire</h1>
        <label>Matricule</label>
        <input type="text" value={matricule} onChange={handLechangeMatricule}/><br/>
        <label>Nom</label>
        <input type="text" value={nom} onChange={handLechangeNom}/><br/>
        <label>Prénom</label>
        <input type="text" value={prenom} onChange={handLechangePrenom}/><br/>
        <button onClick={aficherInfo}>Afficher les informations</button>
        
        </div>
    );
}
export default Formulaire;