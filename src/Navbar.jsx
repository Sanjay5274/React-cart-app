const name ="Heyy";
function Navbar(){
    return(
        <nav>
            <h2>{name}</h2>
            <h1>{false? "yes":"no"}</h1>
            <button>Log in</button>
        </nav>
    );
}
export default Navbar