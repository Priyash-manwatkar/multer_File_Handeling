import React from 'react'
import { useState } from 'react'
import axios from 'axios'
const UploadToCloudinary = () => {
    const [image,setImage]=useState(null);
    const [uploadUrl,setUploadUrl]=useState('');
const [preview, setPreview] = useState(null);
    const handelImage=(e)=>{
        setImage(e.target.files[0])
    }
 
    const handelUrl=async()=>{
        let formData=new FormData();
        formData.append("image",image);

        try {
            let response=await axios.post('http://localhost:8080/api/uploadfile/upload',formData) 
            setUploadUrl(response.data.url)
              setPreview(URL.createObjectURL(image))
        } catch (error) {
            console.log(error)
        }
    }
  return (
    <div className='w-screen h-screen   bg-black '>
    <div className='flex flex-col justify-center items-center h-screen'>
        <div className='flex flex-row justify-between items-center '>
            <input type='file' onChange={ handelImage}  className='border-4 text-center border-amber-300 rounded-3xl bg-amber-300 text-center duration-300 ease-in  w-100 h-15  mt-10 ml-12 md:text-center font-bold pl-25 pt-4 '/>
           
           
             <button onClick={handelUrl}  className='border-4 text-center border-3 rounded-3xl bg-red-300 text-center duration-300 ease-in  w-40 h-17   mt-10 ml-10 md:text-center font-bold '>Upload Photo</button >
 
           
           </div>
           <div>
      {preview && (
        <img src={URL.createObjectURL(image)} width="200" alt="preview" className='border-4 rounded-3xl bg-amber-300  mt-10' />
      )}

      {/* {uploadUrl && (
        <img src={urlUpload} alt="Uploaded" width="200" />
      )} */}
      </div>
    </div>
 </div>
  )
}

export default UploadToCloudinary
