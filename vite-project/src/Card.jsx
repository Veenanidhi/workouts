
import './App.css';

function Card(props){
    const food = "apple";
    return(
        <div className="card">
            <h1>Card</h1>
            <ul>
                <li>{food}</li>
                <li>{props.color}</li>
                <li>Mango</li>
            </ul>
        </div>
    );
}

Card.defaultProps = {
    color: "blue"
};

export default Card