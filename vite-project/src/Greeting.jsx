import  "./App.css"
function Greeting(props){
    const wlcm = <h2 className="welcome">wlcm {props.name}</h2>
    const log = <h2 className="login">pls login</h2>

    return props.isLogged ? wlcm : log;

}

export default Greeting