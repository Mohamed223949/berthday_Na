export default function Panier(props) {
  const { ref, marque, prix, description } = props.infos

  return (
    <li style={{ border:'2px solid black', padding:'5px', marginBottom:'5px' }}>
      {ref} | {marque} | {description} | {prix} DH
    </li>
  )
}