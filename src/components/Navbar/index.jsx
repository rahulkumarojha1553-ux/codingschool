import { href, Link } from "react-router-dom";
import "./navbar.css";
const menus = [
  {
    label: "Home",
    href: "/",
  },
  {
    label: "Admission",
    href: "/Admission",
  },
  {
    label: "Teachers",
    href: "/teachers",
  },
  {
    label: "Gallery",
    href: "/Gallery",
  },
  {
    label: "Holidays",
    href: "/Holidays",
  },
  {
    label: "contact",
    href: "/contact",
  },
];
const Navbar = () => {
  return (
    <nav 
       className='fixed top-0 left-0 w-full z-50'
      style={{
        display: "flex",
        backgroundColor: "white",
        justifyContent: "space-center",
        textAlign: "center",
        alignItems: "center",
        padding: " 10px",
      
        boxShadow: "0px 4px 4px rgba(0, 0, 0, 0.4)",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
        <img
          src="src/assets/image/School.jpeg"
          width="80"
          height="80"
          alt="School Logo"
        />
        <h1
          style={{
            fontWeight: "bold",
            color: "#221954ff",
          }}
        >
          CodeSchool
        </h1>
      </div>
      <ul
        style={{
          display: "flex",
          listStyleType: "none",
          gap: "20px",
          padding: "0",
          margin: "0",
        }}
      >
        {menus.map(function (menu, index) {
          return (
            <li key={index}>
              <Link
                to={menu.href}
                style={{
                  textDecoration: "none",
                  color: "323232",
                  fontWeight: "bold",
                  fontSize: "18px",
                  fontFamily: "Arial, sans-serif",
                  padding: "8px 16px",
                  borderRadius: "4px",
                  transition: "background-color 0.3s, color 0.3s",
                }}
              >
                {menu.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
};
export default Navbar;


// import "./navbar.css";

// const menus = [
//   { label: 'Home', href: '/' },
//   { label: 'Admission', href: '/Admission' },
//   { label: 'Teachers', href: '/teachers' },
//   { label: 'Gallery', href: '/Gallery' },
//   { label: 'Holidays', href: '/Holidays' },
//   { label: 'Contact', href: '/contact' }
// ];

// const Navbar = () => {
//   return (
//     <nav style={{
//       display: "flex",
//       backgroundColor: "white",
//       justifyContent: "space-between",
//       alignItems: "center",
//       padding: "0 28px",
//       boxShadow: "0px 4px 4px rgba(0, 0, 0, 0.4)"
//     }}>
//       <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
//         <img
//           src="/image/school.jpeg" // assuming it's in public/image
//           width="80"
//           height="80"
//           alt="School Logo"
//         />
//         <h1>CodeSchool</h1>
//       </div>
//       <ul style={{
//         display: "flex",
//         listStyleType: "none",
//         gap: "20px",
//         padding: 0,
//         margin: 0
//       }}>
//         {menus.map((menu, index) => (
//           <li key={index}>
//             <Link
//               to={menu.href}
//               style={{
//                 textDecoration: 'none',
//                 color: '#323232',
//                 fontWeight: 'bold',
//                 fontSize: '18px',
//                 fontFamily: 'Arial, sans-serif',
//                 padding: '8px 16px',
//                 borderRadius: '4px',
//                 transition: 'background-color 0.3s, color 0.3s',
//               }}
//             >
//               {menu.label}
//             </Link>
//           </li>
//         ))}
//       </ul>
//     </nav>
//   );
// };

// export default Navbar;
