
import { useState } from "react";
import Swal from "sweetalert2";
import Navbar from "./Navbar";
import Footer from "./Footer";

const Contact = () => {
  const [fullname, setFullname] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
// sweetalert ke liye ye code ka use huaa hai
  const contact = (e) => {
    e.preventDefault();
    console.log(fullname, email, message);
    Swal.fire({
      title: "Success",
      text: "Your message has been sent successfully!",
      icon: "success",
      confirmButtonText: "OK",
    });

    // Optionally reset form
    setFullname("");
    setEmail("");
    setMessage("");
  };

  return (
    <div>
      <Navbar />
      <div
        style={{
          display: "flex",
          padding: 44,
          justifyContent: "space-between",
          gap: 24,
        }}
      >
        <img src="src/assets/image/contact.svg" alt="Contact illustration" />
        <div style={{ width: "50%" }}>
          <form
            onSubmit={contact}
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 24,
            }}
          >
            {/* Full Name */}
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: 8,
              }}
            >
              <label
                style={{
                  fontSize: 18,
                  fontWeight: 500,
                }}
              >
                Full Name
              </label>
              <input
                value={fullname}
                onChange={(e) => setFullname(e.target.value)}
                style={{
                  border: "1px solid #ccc",
                  borderRadius: 8,
                  padding: 16,
                  fontSize: 16,
                }}
                type="text"
                required
                placeholder="Enter your Full Name"
              />
            </div>

            {/* Email */}
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: 8,
              }}
            >
              <label
                style={{
                  fontSize: 18,
                  fontWeight: 500,
                }}
              >
                Email
              </label>
              <input
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                style={{
                  border: "1px solid #ccc",
                  borderRadius: 8,
                  padding: 16,
                  fontSize: 16,
                }}
                type="email"
                required
                placeholder="enteryouremail@gmail.com"
              />
            </div>

            {/* Message */}
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: 8,
              }}
            >
              <label
                style={{
                  fontSize: 18,
                  fontWeight: 500,
                }}
              >
                Message
              </label>
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                style={{
                  border: "1px solid #ccc",
                  borderRadius: 8,
                  padding: 16,
                  fontSize: 16,
                }}
                required
                placeholder="Enter your Message"
              />
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              style={{
                border: "none",
                width: "fit-content",
                padding: "16px 32px",
                backgroundColor: "#6C63FF",
                color: "white",
                fontWeight: 600,
                cursor: "pointer",
              }}
            >
              SUBMIT
            </button>
          </form>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Contact;
