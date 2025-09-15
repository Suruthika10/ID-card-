import { useEffect, useState } from "react";
import Userpreview from "./Components/Userpreview";
function App() {

    const [value, setValue] = useState(
        "Company name",
        "Name",
        "Company adress",
        "Position",
        "photo",
        "phone Number",
        "Email"
    );

    const handleChange = (e) => {
        const { name, value } = e.target;
        setValue((prev) => ({
            ...prev, [name]: value
        }))
    };
    useEffect(() => {
        console.log({ value });
    }, [value]);

    return (
        <div>
            <h2>Employee ID</h2>
            <div>
                <label>
                    <h2>Company name:</h2>
                    <input
                        type="text"
                        name="companyName"
                        onChange={handleChange} />
                </label>
            </div>
            <div>
                <label>
                    <h2>Name:</h2>
                    <input
                        type="text"
                        name="Name"
                        onChange={handleChange} />
                </label>
            </div>
            <div>
                <label>
                    <h2>Company Address:</h2>
                    <input
                        type="text"
                        name="Companyaddress"
                        onChange={handleChange} />
                </label>
            </div>
            <div>
                <label>
                    <h2>Position:</h2>
                    <input
                        type="text"
                        name="position"
                        onChange={handleChange} />
                </label>
            </div>
            <div>
                <label>
                    <h2>Email:</h2>
                    <input
                        type="email"
                        name="EmployeeEmail"
                        onChange={handleChange} />
                </label>
            </div>
            <div>
                <label>
                    <h2>Photo:</h2>
                    <input
                        type="file"
                        name="Name"
                        accept="image/*"
                        onChange={handleChange} />
                </label>
            </div>
            <div>
                <label>
                    <h2>Phone Number:</h2>
                    <input
                        type="Number"
                        name="phonenumber"
                        onChange={handleChange} />
                </label>
            </div>
            <Userpreview value={value} />
        </div>

    )
}

export default App;