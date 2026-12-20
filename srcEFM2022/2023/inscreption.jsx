import {useState} from "react";
export default function Inscreption() {
    const [nom, setNom] = useState ('');
    const [prenom,setPrenom]= useState('');
    const [nomComplet,setNomComplet] = useState('');
    function handLechangenom (event){
        setNom(event.target.value);
    }
    function handLechangeprenom (event){
        setPrenom(event.target.value);
    }
    function aficherInfo(event){
        event.preventDefault();
        setNomComplet(nom + " " + prenom);
    }
    const styleInscription = {
        backgroundColor: 'pink',width: '400px'
    }
    return (
        <div style={styleInscription}>
        <h1>composent Inscription</h1>
        <label>Nom</label>
        <input type="text" value={nom} onChange={handLechangenom}/>
        <label>Prénom</label>
        <input type="text" value={prenom} onChange={handLechangeprenom}/>
        <button onClick={aficherInfo}>Afficher les informations</button>
        <p>{nomComplet}</p>
        </div>
        
    );}
