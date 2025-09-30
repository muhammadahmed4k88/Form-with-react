import { useState } from "react"

function App() {
  const defaultvalue = {
    firstname: "",
    lastname: "",
    email: "",
    password: "",
    gender: "",
    country: ""
  }

  const [inputs, setinputs] = useState(defaultvalue)
  const [showdata, setshowdata] = useState([])

  const handleChange = (e) => {
    const { name, value } = e.target
    setinputs((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setshowdata((prev) => [...prev, inputs]) 
    setinputs(defaultvalue) 
  }

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center py-10">
      {/* Form */}
      <form
        onSubmit={handleSubmit}
        className="bg-white shadow-lg rounded-lg p-6 w-full max-w-md space-y-4"
      >
        <h1 className="text-2xl font-bold text-center mb-4">User Form</h1>

        <input
          type="text"
          name="firstname"
          placeholder="First Name"
          value={inputs.firstname}
          onChange={handleChange}
          className="w-full border rounded p-2"
        />

        <input
          type="text"
          name="lastname"
          placeholder="Last Name"
          value={inputs.lastname}
          onChange={handleChange}
          className="w-full border rounded p-2"
        />

        <input
          type="email"
          name="email"
          placeholder="Email"
          value={inputs.email}
          onChange={handleChange}
          className="w-full border rounded p-2"
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          value={inputs.password}
          onChange={handleChange}
          className="w-full border rounded p-2"
        />

        <div className="flex gap-4">
          <label className="flex items-center gap-2">
            <input
              type="radio"
              name="gender"
              value="male"
              checked={inputs.gender === "male"}
              onChange={handleChange}
            />
            Male
          </label>

          <label className="flex items-center gap-2">
            <input
              type="radio"
              name="gender"
              value="female"
              checked={inputs.gender === "female"}
              onChange={handleChange}
            />
            Female
          </label>
        </div>

        <select
          name="country"
          value={inputs.country}
          onChange={handleChange}
          className="w-full border rounded p-2"
        >
          <option value="">Select country</option>
          <option value="pakistan">Pakistan</option>
          <option value="usa">USA</option>
          <option value="uk">UK</option>
          <option value="uae">UAE</option>
        </select>

        <button
          type="submit"
          className="w-full bg-blue-600 text-white p-2 rounded hover:bg-blue-700 transition"
        >
          Submit
        </button>
      </form>

      {/* Table */}
      {showdata.length > 0 && (
        <div className="mt-10 w-full max-w-4xl">
          <h2 className="text-xl font-semibold mb-4">Submitted Data</h2>
          <table className="w-full border-collapse border border-gray-300">
            <thead className="bg-gray-200">
              <tr>
                <th className="border border-gray-300 p-2">First Name</th>
                <th className="border border-gray-300 p-2">Last Name</th>
                <th className="border border-gray-300 p-2">Email</th>
                <th className="border border-gray-300 p-2">Password</th>
                <th className="border border-gray-300 p-2">Gender</th>
                <th className="border border-gray-300 p-2">Country</th>
              </tr>
            </thead>
            <tbody>
              {showdata.map((data, index) => (
                <tr key={index} className="text-center odd:bg-white even:bg-gray-50">
                  <td className="border border-gray-300 p-2">{data.firstname}</td>
                  <td className="border border-gray-300 p-2">{data.lastname}</td>
                  <td className="border border-gray-300 p-2">{data.email}</td>
                  <td className="border border-gray-300 p-2">{data.password}</td>
                  <td className="border border-gray-300 p-2">{data.gender}</td>
                  <td className="border border-gray-300 p-2">{data.country}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}

export default App
