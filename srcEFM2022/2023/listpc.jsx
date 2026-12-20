import PC from './PC'
import Panier from './Panier'
import { useState } from 'react'

export default function ListPC() {
  const listPC = [
    {id:1, ref:'ref1', marque:'TOSHIBA', prix:15000, description:'PC Portable Gamer TOSHIBA'},
    {id:2, ref:'ref2', marque:'ACER', prix:5000, description:'Pc Portable Chromebook Acer'},
    {id:3, ref:'ref3', marque:'HUAWEI', prix:17000, description:'PC Portable Gamer - HUAWEI'}
  ]

  const [panier, setPanier] = useState([])
  const styleListPC = { border:'5px solid red', padding:'10px', width:'600px' }

  return (
    <div style={styleListPC}>
      <h1>Liste des PCs</h1>
      <ul style={{ listStyleType:'none', padding:'10px' }}>
        {listPC.map(pc => (
          <PC key={pc.id} infos={pc} setPanier={setPanier} panier={panier} />
        ))}
      </ul>

      {panier.length === 0 ? <h1>votre panier est vide</h1> :
        <div>
          <h2>lists des articles de votre panier sont :</h2>
          <ul style={{ listStyleType:'none', padding:'20px' }}>
            {panier.map(pc => (
              <Panier key={pc.id} infos={pc} />
            ))}
          </ul>
        </div>
      }
    </div>
  )
}