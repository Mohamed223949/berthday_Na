import Inscreption from "./inscreption";
import Compteur from "./compteur";
import Listpc from "./listpc";
function App(){
  return(
    <div>
      
      <Inscreption />
      <Compteur debut={0} fin={10} pas={2}/>
      <Listpc />
    </div>
  )
}
export default App;