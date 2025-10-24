// import Navbar from "./Navbar"
// import Footer from "./Footer"
// const Holidays = () => {
//         const holidays = [
//         {
//           title: 'Summer Vacation',
//           durataion: 'June 1 - August 31',
//           date: 'June 1, 2024'
//         },
//            {
//           title: 'Summer Vacation',
//           durataion: 'June 1 - August 31',
//           date: 'June 1, 2024'
//         },
//            {
//           title: 'Summer Vacation',
//           durataion: 'June 1 - August 31',
//           date: 'June 1, 2024'
//         },
//            {
//           title: 'Summer Vacation',
//           durataion: 'June 1 - August 31',
//           date: 'June 1, 2024'
//         },
//            {
//           title: 'Summer Vacation',
//           durataion: 'June 1 - August 31',
//           date: 'June 1, 2024'
//         },

//         ];






//     return (
//         <div>
//             <Navbar />
//             <div style={{
//                 width: '60%',
//                 margin: '0 auto',
//                 padding: '64px',
//             }}>
//                 <h1 style={{
//                     textAlign: 'center',
//                 }}>Holidays</h1>
//                 <table style={{width: "100%"}}>
//                     <thead>
//                         <tr style={{backgroundColor:"#f2f2f2"}}>
//                             {/* Add table headers here, for example: */}
//                             <th style={{padding: 14 }}>S/No</th>                      
//                             <th>Date</th>
//                             <th>Holiday Name</th>
//                             <th>Duration</th>
//                         </tr>
//                     </thead>
//                     <tbody>
//                         {holidays.map((holiday, index) => (
//                             <tr key={index} style={{textAlign: "center", borderBottom: "1px solid #ddd"}}>
//                                 <td style={{padding: 14, borderButton:'1px solid #ddd'}}>{index + 1}</td>
//                                 <td style={{padding: 14, borderButton:'1px solid #ddd'}}>{holiday.date}</td>
//                                 <td style={{padding: 14, borderButton:'1px solid #ddd'}}>{holiday.title}</td>
//                                 <td style={{padding: 14, borderButton:'1px solid #ddd'}}>{holiday.durataion}</td>
//                             </tr>
//                         ))}
//                     </tbody>
//                 </table>

//             </div>
//                 <Footer />
//         </div>
//     )
// }
// export default Holidays


import Navbar from "./Navbar";
import Footer from "./Footer";

const Holidays = () => {
  const holidays = [
    {
      title: 'Summer Vacation',
      duration: 'June 1 - August 31',
      date: 'June 1, 2024'
    },
    // ... more holidays
  ];

  return (
    <div>
      <Navbar />
      <div style={{
        width: '60%',
        margin: '0 auto',
        padding: '64px',
      }}>
        <h1 style={{ textAlign: 'center' }}>Holidays</h1>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ backgroundColor: "#f2f2f2" }}>
              <th style={{ padding: 14 }} scope="col">S/No</th>
              <th scope="col">Date</th>
              <th scope="col">Holiday Name</th>
              <th scope="col">Duration</th>
            </tr>
          </thead>
          <tbody>
            {holidays.map((holiday, index) => (
              <tr key={index} style={{
                textAlign: "center",
                borderBottom: "1px solid #ddd",
                backgroundColor: index % 2 === 0 ? "#fff" : "#f9f9f9"
              }}>
                <td style={{ padding: 14 }}>{index + 1}</td>
                <td style={{ padding: 14 }}>{holiday.date}</td>
                <td style={{ padding: 14 }}>{holiday.title}</td>
                <td style={{ padding: 14 }}>{holiday.duration}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <Footer />
    </div>
  );
};

export default Holidays;
