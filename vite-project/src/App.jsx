import Card from "./Card";
import Greeting from"./Greeting.jsx"
import List from "./List.jsx"

function App() {
  return (
    <>
      <Card color="red"/>
      <Greeting isLogged={false} name="Rohan N Devasia"/>
      <List/>
    </>
  )
}

export default App
