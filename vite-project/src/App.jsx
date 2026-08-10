import Card from "./Card";
import Greeting from"./Greeting.jsx"
import List from "./List.jsx"
import Button from "./Button.jsx"
import Profile from "./Profile.jsx"
import MyComponent from "./MyComponent.jsx"
import Counter from "./Counter.jsx"
import ColorPicker from "./ColorPicker.jsx"
import Todo from "./Todo.jsx"

function App() {



  //render
  // const vegetables = [{id:1, name:"Carrot", calories: 41}, 
  //       {id:2, name:"Broccoli", calories: 55}, 
  //       {id:3, name:"Spinach", calories: 23}];


  return (
    <>
      <Todo />
      {/* <MyComponent /> */}
      {/* <ColorPicker /> */}



      {/* <Card color="red"/>
      <Greeting isLogged={false} name="Rohan N Devasia"/>
      {vegetables.length > 0 ? <List items={vegetables} category="vegetables" />: <h2>No items to display</h2>} */}

      {/* onclick event handler */}
      {/* <Button />
      <Profile /> */}
{/* 
      {/* <Counter/> */}

      {/* <MyComponent/> */}

    </>
  )
}

export default App
