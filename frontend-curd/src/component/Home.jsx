// import React from 'react'
import React, { useState } from "react";

import { assets } from '../assets/assets'
import { useForm } from "react-hook-form";
import ShowDetails from "./ShowDetails";
// import { Axios } from "axios";
import axios from "axios";

export default function Home() {
    const [showPopup, setShowPopup] = useState(false);
    const [showDetails, setShowDetails] = useState(false);
//     const [formData, setFormData] = useState({
//         name: "",
//         email:""
//     });


//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData({ ...formData, [name]: value });
//   };

    

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     console.log("Form Data Object:", formData);
//     alert("Form data stored in object! Check console.");
//     setShowPopup(false);
//   };
const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  // Submit function
  const onSubmit = async (data) => {
        try {
            console.log("Sending data to API:", data);

      // Example API endpoint (replace this with your real backend URL)
      const response = await axios.post("http://localhost:8000/api/users", data);

      console.log("Server Response:", response.data);
      alert("Data submitted successfully!");

      // Close popup and clear form
      setShowPopup(false);
      reset();
    } catch (error) {
      console.error("Error while sending data:", error);
      alert("Something went wrong while submitting!");
    }

  };
    return (
        <div className="min-h-screen bg-cover bg-center bg-no-repeat relative" style={{ backgroundImage: `url(${assets.background})` }}>
            <div className="container mx-auto px-4 lg:px-8 border bg-white/40 backdrop-blur-sm rounded-lg p-6 absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-center">
                <h1 className="text-2xl font-bold mb-4">CRUD Operation</h1>

                <div className="flex justify-center gap-4">
                    <button className="bg-black text-white px-4 py-2 rounded hover:bg-red-600 transition" onClick={() => setShowDetails(true)}>
                        Show Detail
                    </button>

                    <button
                        onClick={() => setShowPopup(true)}
                        className="bg-black text-white px-4 py-2 rounded hover:bg-red-600 transition"
                    >
                        Add Details
                    </button>
                </div>
            </div>

            {/* Popup (Modal) */}
            {showPopup && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 ">
                    <div className="bg-white rounded-lg shadow-lg w-196 p-8 relative">
                        <h2 className="text-xl text-center font-semibold mb-4">Add Details</h2>
                        {/* <form onSubmit={handleSubmit} className="flex flex-col gap-3">
                            <div className="flex flex-row gap-1">
                                <input
                                    type="text"
                                    name="name"
                                    placeholder="Enter name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    className="border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-red-500 w-1/2"
                                />
                                <input
                                    type="email"
                                    name="email"
                                    placeholder="Enter email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    className="border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-red-500 w-1/2"
                                />
                            </div>
                            <div className="flex flex-row gap-1">
                                <input
                                    type="number"
                                    name="number"
                                    placeholder="Enter number"
                                    value={formData.number}
                                    onChange={handleChange}
                                    className="border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-red-500 w-1/2"
                                />

                                <select
                                    name="gender"
                                    value={formData.gender}
                                    onChange={handleChange}
                                    className="border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-red-500 w-1/2"
                                >
                                    <option value="">Select Gender</option>
                                    <option value="Male">Male</option>
                                    <option value="Female">Female</option>
                                    <option value="Other">Other</option>
                                </select>
                            </div>

                            <div className="flex justify-end gap-2 mt-4">
                                <button type="button" className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400" onClick={() => setShowPopup(false)}>
                                    Cancel
                                </button>
                                <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">Save</button>
                            </div>
                        </form> */}
                        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-3">
                            <div className="flex flex-row gap-1">
                                <div className="w-1/2">
                                    <input
                                        type="text"
                                        placeholder="Enter name"
                                        {...register("name", { required: "Name is required" })}
                                        className="border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-red-500 w-full"
                                    />
                                    {errors.name && (
                                        <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>
                                    )}
                                </div>

                                <div className="w-1/2">
                                    <input
                                        type="email"
                                        placeholder="Enter email"
                                        {...register("email", {
                                            required: "Email is required",
                                            pattern: {
                                                value: /^[^@ ]+@[^@ ]+\.[^@ .]{2,}$/,
                                                message: "Enter a valid email",
                                            },
                                        })}
                                        className="border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-red-500 w-full"
                                    />
                                    {errors.email && (
                                        <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>
                                    )}
                                </div>
                            </div>

                            <div className="flex flex-row gap-1">
                                <div className="w-1/2">
                                    <input
                                        type="number"
                                        placeholder="Enter number"
                                        {...register("number", {
                                            required: "Number is required",
                                            minLength: { value: 10, message: "Minimum 10 digits" },
                                        })}
                                        className="border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-red-500 w-full"
                                    />
                                    {errors.number && (
                                        <p className="text-red-500 text-sm mt-1">{errors.number.message}</p>
                                    )}
                                </div>

                                <div className="w-1/2">
                                    <select
                                        {...register("gender", { required: "Select a gender" })}
                                        className="border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-red-500 w-full"
                                    >
                                        <option value="">Select Gender</option>
                                        <option value="Male">Male</option>
                                        <option value="Female">Female</option>
                                        <option value="Other">Other</option>
                                    </select>
                                    {errors.gender && (
                                        <p className="text-red-500 text-sm mt-1">{errors.gender.message}</p>
                                    )}
                                </div>
                            </div>

                            {/* Buttons */}
                            <div className="flex justify-end gap-2 mt-4">
                                <button
                                    type="button"
                                    className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400"
                                    onClick={() => {
                                        setShowPopup(false);
                                        reset();
                                    }}
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
                                >
                                    Save
                                </button>
                            </div>
                        </form>

                        {/* Close Button (optional small X) */}
                        <button className="absolute top-2 right-3 text-gray-500 hover:text-red-500 text-xl" onClick={() => setShowPopup(false)}>×</button>
                    </div>
                </div>
            )}

            {showDetails && <ShowDetails onClose={() => setShowDetails(false)} />}
        </div>
    );
}
