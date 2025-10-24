import Navbar from "./Navbar"
const NotFound = () => {
    return (
        <div style={{textAlign:"center",marginTop:"50px",
            height:"100vh",display:"flex",flexDirection:"column",justifyContent:"center",alignItems:"center"
        }}> 

            <img src="./Image/Error.svg" alt="" />
            <h1 style={{
                color: "#6b63ffff",
                
            }}>404 - Page Not Found</h1>
            <p style={{
                color: "#0c0808",
                fontSize:"20px",
                fontWeight:"bold"
            }}>Sorry, the page you are looking for does not exist.</p>
        </div>
    )
}   
export default NotFound