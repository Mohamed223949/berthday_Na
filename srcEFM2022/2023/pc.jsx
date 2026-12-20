export default function PC(props) {
  const {  ref, marque, prix, description } = props.infos
  const setPanier = props.setPanier
  const panier = props.panier
  const stylePC = { border:'5px solid blue', backgroundColor:'pink', marginBottom:'10px', padding:'20px' }

  function AjouterAuPanier() {
    setPanier([...panier, props.infos])
    alert(`le PC de réference : ${ref} est bien ajouté dans le panier`)
  }

  return (
    <li style={stylePC}>
      réf : {ref}, marque : {marque} description : {description}, prix : {prix} DH
      <br />
      <button onClick={AjouterAuPanier}>Ajouter au panier</button>
    </li>
  )
}