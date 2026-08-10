import {useState} from "react"


function MyComponent() {

    //updating array of objects in useState- update function

    const [cake, setCake] = useState([]);
    const [cakeName, setCakeName] = useState("");
    const [cakeFlavor, setCakeFlavor] = useState("");
    const [cakePrice, setCakePrice] = useState(0);

    const handleAddCake = () => {
        const newCake = {
            name: cakeName,
            flavor: cakeFlavor,
            price: cakePrice
        }
        setCake(prevCake => [...prevCake, newCake]);
        setCakeName("");
        setCakeFlavor("");
        setCakePrice(0);
    }

    const handleCakeName =(event) =>{
        setCakeName(event.target.value);
    }

    const handleCakeFlavor =(event) =>{
        setCakeFlavor(event.target.value);
    }

    const handleCakePrice =(event) =>{
        setCakePrice(event.target.value);
    }





    //updating Array in useState- update function
    // const [fruits, setFruits] = useState(["apple", "banana", "orange"]);

    // const handleAddFruit = () => {
    //     const newFruit = document.getElementById("fruitInput").value;
    //     document.getElementById("fruitInput").value = "";
    //     setFruits(prevFruits =>([...prevFruits,newFruit]));
    // }

    // const handleRemoveFruit = (index) => {
    //     setFruits(prevFruits => prevFruits.filter((_, i) => i !== index));
    // }





    //WORKING WITH OBJECTS IN USESTATE- update function
    // const [car, setCar] = useState({name: "Porsche", model: "911", year: 2021});

    // const handleCarNameChange = (e) => {
    //     setCar(c => ({...c, name: e.target.value}));
    // }

    // const handleCarModelChange = (e) => {
    //     setCar(c => ({...c, model: e.target.value}));
    // }

    // const handleCarYearChange =(e) =>{
    //     setCar(c =>({...c, year: e.target.value}));
    // }


    //WORKING WITH ONCHANGE EVENT

    // const [text, setText] = useState("");
    // const [area, setArea] = useState("");
    // const [slct, setSlct] = useState("");
    // const [inputValue, setInputValue] = useState("");

    // const handleTextChange = (event) => {
    //     setText(event.target.value);
    // }

    // const handleAreaChange = (event) => {
    //     setArea(event.target.value);
    // }

    // const handleSelectChange = (event) => {
    //     setSlct(event.target.value);
    // }

    // const handleInputChange = (event) => {
    //     setInputValue(event.target.value);
    // }



    // working with useState

    // const [name, setName] = useState("Rohan N Devasia");
    // const [age, setAge] = useState(20);

    // const updateName=()=>{
    //     setName("Roroo");
    // }

    // const updateAge=()=>{
    //     setAge(age +1);
    // };

    return(
        <>
        <div>
            <h2>List of Cakes</h2>
            <ul>
                {cake.map((c, index) => (
                    <li key={index}>
                        Name: {c.name}, Flavor: {c.flavor}, Price: {c.price}
                    </li>
                ))}
            </ul>

            <input type="text" value={cakeName} placeholder="Cake Name" onChange={handleCakeName} />
            <input type="text" value={cakeFlavor} placeholder="Cake Flavor" onChange={handleCakeFlavor} />
            <input type="number" value={cakePrice} placeholder="Cake Price" onChange={handleCakePrice} />
            <button onClick={handleAddCake}>Add Cake</button>
        </div>









        {/* <div>
            <h2>My Favourite Fruits</h2>
            <ul>
                {fruits.map((fruit, index) => (
                    <li key={index}>
                        {fruit}
                        <button onClick={() => handleRemoveFruit(index)}>Remove</button>
                    </li>
                ))}
            </ul>
            <input type="text" id="fruitInput" placeholder="Enter a fruit" />
            <button onClick={handleAddFruit} id="fruitInput">Add Fruit</button>
        </div> */}





        {/* <div>
            <h2>My favourite car is : {car.name} {car.model} ({car.year})</h2>
            <input value={car.name} onChange={handleCarNameChange} />
            <input value={car.model} onChange={handleCarModelChange} />
            <input value={car.year} onChange={handleCarYearChange} />
        </div> */}








        {/* <input type="text" value={text} onChange={handleTextChange} />
        <p>Text: {text}</p>

        <input type="textarea" value={area} onChange={handleAreaChange} />
        <p>Area: {area}</p>

        <select value={slct} onChange={handleSelectChange}>
            <option value="">Select an option</option>
            <option value="option1">Option 1</option>
            <option value="option2">Option 2</option>
            <option value="option3">Option 3</option>
        </select>
        <p>Selected Option: {slct}</p>

        <input type="radio" name="radioGroup" value="option1" checked={inputValue === "option1"} onChange={handleInputChange} /> Option 1
        <input type="radio" name="radioGroup" value="option2" checked={inputValue === "option2"} onChange={handleInputChange} /> Option 2
        <input type="radio" name="radioGroup" value="option3" checked={inputValue === "option3"} onChange={handleInputChange} /> Option 3
        <p>Selected Radio Option: {inputValue}</p>   */}
        

        {/* <p>Name:{name} </p>
        <button onClick={updateName}>Update Name</button>

        <p>Age:{age}</p>
        <button onClick={updateAge}>Update Age</button> */}

        </>
    );

}



export default MyComponent