// import React, { useState } from "react";
// import "./App.css";

// export default function App() {
//   const [formData, setFormData] = useState({
//     group: "",
//     studentName: "",
//     fatherName: "",
//     motherName: "",
//     password: "",
//     dobDay: "",
//     dobMonth: "",
//     dobYear: "",
//     mobile: "",
//     email: "",
//     presentAddress: "",
//     permanentAddress: "",
//     gender: "",
//     transactionId: "",
//     amount: "1020",
//     bkashMobile: "",
//   });

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData({ ...formData, [name]: value });
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     console.log("Submitted Data:", formData);
//     alert("Application Submitted Successfully!");
//   };

//   return (
//     <div className="container">
//       <header className="header">
//         <h1>Online Application System</h1>
//         <h2>Professional M.Sc in CSE (21th Batch)</h2>
//         <p><strong>Application Deadline:</strong> 05/01/2026, 11:59 PM</p>
//         <p><strong>Admission Test:</strong> 09/01/2026, 10:00 AM</p>
//         <p><strong>Class Start:</strong> 16/01/2026, 09:00 AM</p>
//       </header>

//       <nav className="nav">
//         <a href="#">Home</a>
//         <a href="#">Eligibility Criteria</a>
//         <a href="#">Admit Card Download</a>
//         <a href="#">Application Form Download</a>
//       </nav>

//       <section className="notice">
//         <ul>
//           <li>All information should be written clearly and correctly.</li>
//           <li>Passport size colored photograph is required.</li>
//           <li>Information will be used for all official documents.</li>
//           <li>Authority will not be responsible for wrong information.</li>
//         </ul>
//       </section>

//       <form className="form" onSubmit={handleSubmit}>
//         <h3>Admission Information</h3>

//         <label>Admission Group</label>
//         <input name="group" value={formData.group} onChange={handleChange} required />

//         <label>Student’s Name (SSC Certificate)</label>
//         <input name="studentName" value={formData.studentName} onChange={handleChange} required />

//         <label>Father’s Name</label>
//         <input name="fatherName" value={formData.fatherName} onChange={handleChange} required />

//         <label>Mother’s Name</label>
//         <input name="motherName" value={formData.motherName} onChange={handleChange} required />

//         <label>Enter New Password</label>
//         <input type="password" name="password" value={formData.password} onChange={handleChange} required />

//         <label>Date of Birth</label>
//         <div className="dob">
//           <input placeholder="Day" name="dobDay" value={formData.dobDay} onChange={handleChange} />
//           <input placeholder="Month" name="dobMonth" value={formData.dobMonth} onChange={handleChange} />
//           <input placeholder="Year" name="dobYear" value={formData.dobYear} onChange={handleChange} />
//         </div>

//         <label>Mobile Number</label>
//         <input name="mobile" value={formData.mobile} onChange={handleChange} required />

//         <label>Email</label>
//         <input type="email" name="email" value={formData.email} onChange={handleChange} />

//         <label>Present Address</label>
//         <textarea name="presentAddress" value={formData.presentAddress} onChange={handleChange}></textarea>

//         <label>Permanent Address</label>
//         <textarea name="permanentAddress" value={formData.permanentAddress} onChange={handleChange}></textarea>

//         <label>Gender</label>
//         <div className="radio">
//           <label><input type="radio" name="gender" value="Male" onChange={handleChange} /> Male</label>
//           <label><input type="radio" name="gender" value="Female" onChange={handleChange} /> Female</label>
//         </div>

//         <h3>Payment Information</h3>

//         <label>Bank Transaction ID</label>
//         <input name="transactionId" value={formData.transactionId} onChange={handleChange} />

//         <label>Amount</label>
//         <input name="amount" value={formData.amount} readOnly />

//         <label>bKash Sender Mobile</label>
//         <input name="bkashMobile" value={formData.bkashMobile} onChange={handleChange} />

//         <label>Upload Your Full Face Photo</label>
//         <input type="file" />

//         <p className="fee-note">
//           Application fee is <strong>1020/= Taka</strong>. Send via bKash to <strong>+01712501961</strong> using applicant’s name as reference.
//         </p>

//         <button type="submit">Submit Application</button>
//       </form>

//       <footer className="footer">
//         <p>For technical issues contact: +01914-778500</p>
//       </footer>
//     </div>
//   );
// }



import React, { useState } from "react";
import "./App.css";

export default function App() {
  const [formData, setFormData] = useState({
    group: "",
    studentName: "",
    fatherName: "",
    motherName: "",
    password: "",
    dobDay: "",
    dobMonth: "",
    dobYear: "",
    mobile: "",
    email: "",
    presentAddress: "",
    permanentAddress: "",
    gender: "",
    transactionId: "",
    amount: "1020",
    bkashMobile: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Submitted Data:", formData);
    alert("Application Submitted Successfully!");
  };

  return (
    <div className="container">
      <header className="header">
        <h1>Online Application System</h1>
        <h2>Professional M.Sc in CSE (21th Batch)</h2>
        <p><strong>Application Deadline:</strong> 05/01/2026, 11:59 PM</p>
        <p><strong>Admission Test:</strong> 09/01/2026, 10:00 AM</p>
        <p><strong>Class Start:</strong> 16/01/2026, 09:00 AM</p>
      </header>

      <nav className="nav">
        <a href="#">Home</a>
        <a href="#">Eligibility Criteria</a>
        <a href="#">Admit Card Download</a>
        <a href="#">Application Form Download</a>
      </nav>

      <section className="notice">
        <ul>
          <li>All information should be written clearly and correctly.</li>
          <li>Passport size colored photograph is required.</li>
          <li>Information will be used for all official documents.</li>
          <li>Authority will not be responsible for wrong information.</li>
        </ul>
      </section>

      <form className="form" onSubmit={handleSubmit}>
        <h3>Admission Information</h3>

        <label>Admission Group</label>
        <input name="group" value={formData.group} onChange={handleChange} required />

        <label>Student’s Name (SSC Certificate)</label>
        <input name="studentName" value={formData.studentName} onChange={handleChange} required />

        <label>Father’s Name</label>
        <input name="fatherName" value={formData.fatherName} onChange={handleChange} required />

        <label>Mother’s Name</label>
        <input name="motherName" value={formData.motherName} onChange={handleChange} required />

        <label>Enter New Password</label>
        <input type="password" name="password" value={formData.password} onChange={handleChange} required />

        <label>Date of Birth</label>
        <div className="dob">
          <input placeholder="Day" name="dobDay" value={formData.dobDay} onChange={handleChange} />
          <input placeholder="Month" name="dobMonth" value={formData.dobMonth} onChange={handleChange} />
          <input placeholder="Year" name="dobYear" value={formData.dobYear} onChange={handleChange} />
        </div>

        <label>Mobile Number</label>
        <input name="mobile" value={formData.mobile} onChange={handleChange} required />

        <label>Email</label>
        <input type="email" name="email" value={formData.email} onChange={handleChange} />

        <label>Present Address</label>
        <textarea name="presentAddress" value={formData.presentAddress} onChange={handleChange}></textarea>

        <label>Permanent Address</label>
        <textarea name="permanentAddress" value={formData.permanentAddress} onChange={handleChange}></textarea>

        <label>Gender</label>
        <div className="radio">
          <label><input type="radio" name="gender" value="Male" onChange={handleChange} /> Male</label>
          <label><input type="radio" name="gender" value="Female" onChange={handleChange} /> Female</label>
        </div>

        <h3>Educational Qualifications</h3>

        <table className="edu-table">
          <thead>
            <tr>
              <th>Name of Degree</th>
              <th>Board / University</th>
              <th>Group / Subject</th>
              <th>Passing Year</th>
              <th>Result</th>
              <th>Duration</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>S.S.C / Equivalent</td>
              <td><input /></td>
              <td><input /></td>
              <td><input /></td>
              <td><input /></td>
              <td><input /></td>
            </tr>
            <tr>
              <td>H.S.C / Equivalent</td>
              <td><input /></td>
              <td><input /></td>
              <td><input /></td>
              <td><input /></td>
              <td><input /></td>
            </tr>
            <tr>
              <td>B.Sc / B.A</td>
              <td><input /></td>
              <td><input /></td>
              <td><input /></td>
              <td><input /></td>
              <td><input /></td>
            </tr>
            <tr>
              <td>M.Sc / M.A</td>
              <td><input /></td>
              <td><input /></td>
              <td><input /></td>
              <td><input /></td>
              <td><input /></td>
            </tr>
          </tbody>
        </table>

        <h3>Payment Information</h3>

        <label>Bank Transaction ID</label>
        <input name="transactionId" value={formData.transactionId} onChange={handleChange} />

        <label>Amount</label>
        <input name="amount" value={formData.amount} readOnly />

        <label>bKash Sender Mobile</label>
        <input name="bkashMobile" value={formData.bkashMobile} onChange={handleChange} />

        <label>Upload Your Full Face Photo</label>
        <input type="file" />

        <p className="fee-note">
          Application fee is <strong>1020/= Taka</strong>. Send via bKash to <strong>+01712501961</strong> using applicant’s name as reference.
        </p>

        <button type="submit">Submit Application</button>
      </form>

      <footer className="footer">
        <p>For technical issues contact: +01914-778500</p>
      </footer>
    </div>
  );
}
