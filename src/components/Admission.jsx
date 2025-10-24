import Navbar from "./Navbar"
import Footer from "./Footer"
import { useState } from "react"

const Admission = () => {
    const [form, setForm] = useState({
        name: "",
        fatherName: "",
        motherName: "",
        contactNumber: "",
        fatherPhone: "",
        email: "",
        address: "",
        dob: "",
        gender: "",
        course: ""
    })

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value })
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        alert(`Admission submitted for ${form.name}!`)
        // You can add API call or further logic here
    }

    return (
        <div>
            <Navbar />
            <div style={{
                maxWidth: "500px",
                margin: "40px auto",
                padding: "30px",
                border: "2px solid #4A90E2",
                borderRadius: "16px",
                background: "linear-gradient(135deg, #e3f0ff 0%, #f9e3ff 100%)",
                boxShadow: "0 4px 16px rgba(74,144,226,0.15)"
            }}>
                <div style={{ textAlign: "center", marginBottom: "20px" }}>
                    <img
                        src="src/assets/image/School.jpeg" 
                        alt="School Logo"
                        style={{ width: "80px", marginBottom: "10px" }}
                    />
                    <h1 style={{ color: "#4A90E2", fontWeight: "bold", marginBottom: "5px" }}>
                        CodeSchool
                    </h1>
                    <p style={{ color: "#7B1FA2", fontSize: "18px", marginBottom: "0" }}>
                        Admission Form
                    </p>
                </div>
                <form onSubmit={handleSubmit}>
                    <div style={{ marginBottom: "12px" }}>
                        <label style={{ color: "#4A90E2" }}>Student Name:</label><br />
                        <input
                            type="text"
                            name="name"
                            value={form.name}
                            onChange={handleChange}
                            required
                            style={{ width: "100%", padding: "8px", borderRadius: "6px", border: "1px solid #B39DDB" }}
                        />
                    </div>
                    <div style={{ marginBottom: "12px" }}>
                        <label style={{ color: "#4A90E2" }}>Father's Name:</label><br />
                        <input
                            type="text"
                            name="fatherName"
                            value={form.fatherName}
                            onChange={handleChange}
                            required
                            style={{ width: "100%", padding: "8px", borderRadius: "6px", border: "1px solid #B39DDB" }}
                        />
                    </div>
                    <div style={{ marginBottom: "12px" }}>
                        <label style={{ color: "#4A90E2" }}>Mother's Name:</label><br />
                        <input
                            type="text"
                            name="motherName"
                            value={form.motherName}
                            onChange={handleChange}
                            required
                            style={{ width: "100%", padding: "8px", borderRadius: "6px", border: "1px solid #B39DDB" }}
                        />
                    </div>
                    <div style={{ marginBottom: "12px" }}>
                        <label style={{ color: "#4A90E2" }}>Contact Number:</label><br />
                        <input
                            type="tel"
                            name="contactNumber"
                            value={form.contactNumber}
                            onChange={handleChange}
                            required
                            style={{ width: "100%", padding: "8px", borderRadius: "6px", border: "1px solid #B39DDB" }}
                        />
                    </div>
                    <div style={{ marginBottom: "12px" }}>
                        <label style={{ color: "#4A90E2" }}>Father's Phone Number:</label><br />
                        <input
                            type="tel"
                            name="fatherPhone"
                            value={form.fatherPhone}
                            onChange={handleChange}
                            required
                            style={{ width: "100%", padding: "8px", borderRadius: "6px", border: "1px solid #B39DDB" }}
                        />
                    </div>
                    <div style={{ marginBottom: "12px" }}>
                        <label style={{ color: "#4A90E2" }}>Email:</label><br />
                        <input
                            type="email"
                            name="email"
                            value={form.email}
                            onChange={handleChange}
                            required
                            style={{ width: "100%", padding: "8px", borderRadius: "6px", border: "1px solid #B39DDB" }}
                        />
                    </div>
                    <div style={{ marginBottom: "12px" }}>
                        <label style={{ color: "#4A90E2" }}>Address:</label><br />
                        <textarea
                            name="address"
                            value={form.address}
                            onChange={handleChange}
                            required
                            rows={2}
                            style={{ width: "100%", padding: "8px", borderRadius: "6px", border: "1px solid #B39DDB" }}
                        />
                    </div>
                    <div style={{ marginBottom: "12px" }}>
                        <label style={{ color: "#4A90E2" }}>Date of Birth:</label><br />
                        <input
                            type="date"
                            name="dob"
                            value={form.dob}
                            onChange={handleChange}
                            required
                            style={{ width: "100%", padding: "8px", borderRadius: "6px", border: "1px solid #B39DDB" }}
                        />
                    </div>
                    <div style={{ marginBottom: "12px" }}>
                        <label style={{ color: "#4A90E2" }}>Gender:</label><br />
                        <select
                            name="gender"
                            value={form.gender}
                            onChange={handleChange}
                            required
                            style={{ width: "100%", padding: "8px", borderRadius: "6px", border: "1px solid #B39DDB" }}
                        >
                            <option value="">Select</option>
                            <option value="male">Male</option>
                            <option value="female">Female</option>
                            <option value="other">Other</option>
                        </select>
                    </div>
                    <div style={{ marginBottom: "12px" }}>
                        <label style={{ color: "#4A90E2" }}>Course:</label><br />
                        <input
                            type="text"
                            name="course"
                            value={form.course}
                            onChange={handleChange}
                            required
                            style={{ width: "100%", padding: "8px", borderRadius: "6px", border: "1px solid #B39DDB" }}
                        />
                    </div>
                    <button
                        type="submit"
                        style={{
                            padding: "12px 30px",
                            background: "linear-gradient(90deg, #4A90E2 0%, #7B1FA2 100%)",
                            color: "#fff",
                            border: "none",
                            borderRadius: "8px",
                            fontWeight: "bold",
                            fontSize: "16px",
                            cursor: "pointer",
                            marginTop: "10px"
                        }}
                    >
                        Submit
                    </button>
                </form>
            </div>
            <Footer />
        </div>
    )
}
export default Admission