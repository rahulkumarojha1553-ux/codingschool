import Navbar from "./Navbar"
import Footer from "./Footer"

const teachers = [
    {
        image: "src/assets/Image/ai.jpg",
        name: "Mr. John Doe",
        subject: "BECH CS (Bhupendra Narayan Mandal University)",
    },
        {
        image: "src/assets//Image/aitwo.jpg" ,
        name: "Mr. John Doe",
        subject: "BCA (Bhupendra Narayan Mandal University)",
    },
        {
        image: "src/assets//Image/generated.png",
        name: "Mr. John Doe",
        subject: "MCA (Bhupendra Narayan Mandal University)",
    },
        {
        image: "src/assets//Image/teacher.jpeg",
        name: "Mr. John Doe",
        subject: "BECH CS (Bhupendra Narayan Mandal University)",
    },
        {
        image: "src/assets//Image/teacherthree.jpg",
        name: "Mr. John Doe",
        subject: "BECH CS (Bhupendra Narayan Mandal University)",
    },
        {
        image: "src/assets//Image/teachero.jpeg" ,
        name: "Mr. John Doe",
        subject: "BECH CS (Bhupendra Narayan Mandal University)",
    },
        {
        image: "src/assets//Image/teachertwo.jpg" ,
        name: "Mr. John Doe",
        subject: "BECH CS (Bhupendra Narayan Mandal University)",
    },
        {
        image: "src/assets//Image/three.jpg" ,
        name: "Mr. John Doe",
        subject: "BECH CS (Bhupendra Narayan Mandal University)",
    },
        {
        image: "src/assets//Image/photo.jpg" ,
        name: "Mr. John Doe",
        subject: "BECH CS (Bhupendra Narayan Mandal University)",
    }
]



const Teachers = () => {
    return (
        <div>
            <Navbar />
              <div>
                <header style={{ height: 280,
                    background: '#221954ff',
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                     
                }}>
                    <h1 style={{fontSize: 60,
                        color: 'white', 
                    }}><i className="ri-presentation-fill" style={{marginRight: 16}}></i>
                        Teachers</h1>
                </header>
                <section style={{
                    width: '80%',
                    margin: '0 auto',
                    padding: '20px 0',
                    display: 'flex',
                    gap: '1%',
                    flexWrap: 'wrap',
                    rowGap: 48,
                    coloumnGap: '5%',
                    justifyContent: 'space-evenly',
                //    alignItems: 'evenly',
                }}>
                    {
                        teachers.map(function(item){ 
                            return (
                                     <div style={{width: '25%'}}>
                    <img src={item.image} alt=""  width='100%' height='60%'/>
                    <h2>{item.name}</h2>
                    <p style={{padding: '0', margin: '0',marginBottom:'10px',
                         color: 'gray'}}>{item.subject}</p>
                 </div>
                            )
                        })
                }
                </section>
              </div> 
        
              <Footer />
        </div>
    )
}
export default Teachers