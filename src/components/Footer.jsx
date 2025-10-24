import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer
      style={{
        textAlign: 'center',
        padding: '60px 100px',
        backgroundColor: '#03011c',
        color: 'white',
        display: 'flex',
        gap: '150px',
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: '20px',
        // flexWrap: 'wrap',
      }}
    >
      {/* Column 1 */}
      <div style={{width: '100%'}}>
        <h2 style={{ color: '#f5f5f5', fontWeight: 'bold',
         margin:0}}>
          Codeschool</h2>
        <p style={{color: 'ccc' , fontWeight: '300'}}>Online learning community for coder kids powered by Codeschool.</p>
        <br />
        <p style={{ color: '#f5f5f5' }}>&copy; 2024 School. All rights reserved.</p>
      </div>

      {/* Column 2 - Useful Links */}
      <div style={{width: '100%'}}>
        <h2 style={{ color: '#f5f5f5', fontWeight: 'bold' }}>Useful Links</h2>
        <ul style={{ listStyleType: 'none',
            display: 'flex', flexDirection: 'column',
            gap: '10px',
            margin: 0,
            padding: 0 }}>
          <li>
            <Link to="/" style={{ color: 'white', textDecoration: 'none' }}>
              Home
            </Link>
          </li>
          <li>
            <Link to="/teachers" style={{ color: 'white', textDecoration: 'none' }}>
              Teachers
            </Link>
          </li>
          <li>
            <Link to="/Admission" style={{ color: 'white', textDecoration: 'none' }}>
                Admission
            </Link>
          </li>
             <li>
            <Link to="/Holidays" style={{ color: 'white', textDecoration: 'none' }}>
              Holidays
            </Link>
          </li>
             <li>
            <Link to ="/Gallery" style={{ color: 'white', textDecoration: 'none' }}>
                Gallery
            </Link>
          </li>
             <li>
            <Link to="/Contact" style={{ color: 'white', textDecoration: 'none' }}>
                Contact us 
            </Link>
          </li>
      
        </ul>
      </div>
      {/* Column 2 - Useful Links */}
      <div style={{width: '100%'}}>
        <h2 style={{ color: '#f5f5f5', fontWeight: 'bold' }}>Social Links</h2>
        <ul style={{ listStyleType: 'none',
            display: 'flex', flexDirection: 'column',
            gap: '10px',
            margin: 0,
            padding: 0 }}>
          <li>
            <a href="#" style={{ color: 'white', textDecoration: 'none' }}>
              <i className="ri-youtube-fill" style={{marginRight: 4, color: '#F61F1F'}}></i>
              YouTube
            </a>
          </li>
          <li>
            <a href="#" style={{ color: 'white', textDecoration: 'none' }}>
              <i className="ri-instagram-fill"   style={{marginRight: 4, color: '#ff451cff'}}></i>
              Instagram
            </a>
          </li>
             <li>
            <a href="#" style={{ color: 'white', textDecoration: 'none' }}>
              <i className="ri-facebook-circle-fill" style={{marginRight: 4, color: '#300edbe6'}}></i>
              Facebook
            </a>
          </li>
             <li>
            <a href="#" style={{ color: 'white', textDecoration: 'none' }}>
              <i className="ri-linkedin-fill" style={{marginRight: 4, color: '#08deffff'}}></i>
                Linkedin
            </a>
          </li>
             <li>
            <a href="#" style={{ color: 'white', textDecoration: 'none' }}>
              <i className="ri-twitter-x-fill"
              style={{marginRight: 4, color: '#13c9f2ff'}}></i>
                Twitter
            </a>
          </li>
             <li>
            <a href="#" style={{ color: 'white', textDecoration: 'none' }}>
              <i class="ri-whatsapp-fill" style={{marginRight: 4, color: '#12D921ED'}}></i>
                WhatsApp
            </a>
          </li>
        </ul>
      </div>


      {/* Column 3 */}
      <div style={{width: '100%'}}>
        <h2 style={{ color: 'white', fontWeight: 'bold' }}>Enquiry</h2>
        <form style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <input 
            name="fullname" placeholder="fullname" 
            style={{ border: 'none',
                padding: '10px',
                borderRadius: '5px',
                
            }} />
             <input 
            name="Email" placeholder="example@gmail.com" 
            style={{ border: 'none',
                padding: '10px',
                borderRadius: '5px',
                margin: '10px',
            }} />
               <textarea 
            name="feedback" placeholder="feedback" type="email"
            required
            style={{ border: 'none',
                padding: '10px',
                borderRadius: '5px',
            }} />
              <button style={{
        width:'fix-content',
        border: 'none',
        color: 'white',
        background: 'orange',
        borderradius: '5px',
        padding: '12px 20px',
      }}>Submit</button>
        </form>
      </div>
    
     
    </footer>
  );
};

export default Footer;
