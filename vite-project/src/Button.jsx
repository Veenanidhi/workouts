
function Button(){

    let count = 0;

    const handleClick = (name) => {
        
        if (count < 2) {
            count++;
            console.log(`${name} Button clicked`);
        } else {
            console.log(`${name} Stop clicking me`);
        }
    };

    return (
        <button onClick={() => handleClick("Roroo")}>Click me</button>
    );
}

export default Button