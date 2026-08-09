 
function Profile(){
    const imgUrl = "./src/assets.hero.png";
    const handleClick =(e) => e.target.style.display="none";
    return(
        <div>
            <img onClick={handleClick} src={imgUrl} alt="hero" />
        </div>
    );
}

export default Profile;