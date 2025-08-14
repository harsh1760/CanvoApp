import React, { useState } from 'react';
import { FaRegFileWord } from "react-icons/fa";
import axios from "axios";
export const Home = () => {
  const [selectedFile, setSelectedFile] = useState(null);
  const[convert,setconvert]=useState("");
  const[seDownloadError,setDownloadError]=useState("");
  console.log(selectedFile);

  const handleFileChange = (e) => {
    setSelectedFile(e.target.files[0]);
  };

  const handleSubmit = async (event) => {
  event.preventDefault();
  if (!selectedFile) {
    alert("please select a file");
    return;
  }

  const formData = new FormData();
  formData.append("file", selectedFile);

  try {
    const response = await axios.post("http://localhost:3000/convertfile", formData, {
      responseType: "blob",
    });

    const url = window.URL.createObjectURL(new Blob([response.data]));
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute(
      "download",
      selectedFile.name.replace(/\.[^/.]+$/, "") + ".pdf"
    );
    document.body.appendChild(link);
    link.click();
    link.remove();

    setSelectedFile(null);
    setDownloadError("");
    setconvert("File converted successfully");
  } catch (error) {
    console.log(error);

    if(error.response && error.response.status==400){
        setDownloadError("Error occured",error.response.data.message);
    }else{
        setconvert("");
    }
  }
};


  return (
    <div className="max-w-screen-2xl mx-auto container px-6 py-3 md:px-40">
      <div className='flex h-screen items-center justify-center'>
        <div className='border-2 border-dashed px-4 py-2 md:px-8 md:py-6 border-indigo-400 rounded-lg shadow-lg'>
          <h1>Convert Word to PDF Online</h1>
          <p className='text-sm text-center mb-5'>
            Easily convert Word documents to PDF format online, without having to install any software
          </p>

          <div className='flex flex-col items-center space-y-4'>
            <input
              type="file"
              accept=".doc,.docx"
              onChange={handleFileChange}
              className='hidden'
              id='FileInput'
            />
            <label
              htmlFor="FileInput"
              className="w-full flex items-center justify-center gap-2 px-4 py-6 bg-gray-100 text-gray-700 rounded-lg shadow-lg cursor-pointer border border-blue-300 hover:bg-blue-700 hover:text-white duration-300"
            >
              <FaRegFileWord />
              <span>{selectedFile ? selectedFile.name : "Select Word File"}</span>
            </label>

            <button  onClick={handleSubmit}  disabled={!selectedFile} className='text-white disabled:bg-gray-300 bg-blue-500 hover:bg-blue-700 duration-300 font-bold px-4 py-2 rounded-lg'>
              Convert File
            </button>
            {convert && (<div className='text-green-500 text-center' >{convert}</div>)}
            {seDownloadError && (<div className='text-red-500 text-center' >{seDownloadError}</div>)}
          </div>
        </div>
      </div>
    </div>
  );
};
