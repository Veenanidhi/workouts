import {useState} from "react"


function MyComponent() {

    //WORKING WITH ONCHANGE EVENT

    const [text, setText] = useState("");
    const [area, setArea] = useState("");
    const [slct, setSlct] = useState("");
    const [inputValue, setInputValue] = useState("");

    const handleTextChange = (event) => {
        setText(event.target.value);
    }

    const handleAreaChange = (event) => {
        setArea(event.target.value);
    }

    const handleSelectChange = (event) => {
        setSlct(event.target.value);
    }

    const handleInputChange = (event) => {
        setInputValue(event.target.value);
    }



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
        <input type="text" value={text} onChange={handleTextChange} />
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
        <p>Selected Radio Option: {inputValue}</p>  
        

        {/* <p>Name:{name} </p>
        <button onClick={updateName}>Update Name</button>

        <p>Age:{age}</p>
        <button onClick={updateAge}>Update Age</button> */}

        </>
    );

}



export default MyComponent