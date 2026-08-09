
function List(props){
    //rendering list of items using map function
    // const fruits = ["Apple", "Banana", "Mango", "Grapes"];
    // const listItems = fruits.map(fruit => <li>{fruit}</li>);
    // return(<ol>{listItems}</ol>)

    //rendering list of obj
    
        const items =props.items
        const category = props.category
        const listItems = props.items.map(item => <li>{item.name} {item.calories} </li>)
        
        return(<>
        <h2>List of {category}</h2>
        <ol>{listItems}</ol>
        </>);
}

export default List;