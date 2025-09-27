import { useState } from "react"
import { FaCamera } from "react-icons/fa";
import Tabs from "./Tabs";


const Profile = () => {
  const [bannerUrl,setBannerUrl] = useState("https://placehold.co/1500x400");
  const [profileUrl,setProfileUrl] = useState("https://placehold.co/100");

  const handleBannerChange=(event:any)=>{
    const file = event.target.files[0];

    if(file){
      setBannerUrl(URL.createObjectURL(file))
    }
  };

  const handleProfileChange = (event:any)=>{
    const file = event.target.files[0];

    if(file){
      setProfileUrl(URL.createObjectURL(file));
    }
  };

  return (
    <div className="relative w-[94%] ml-[5rem]">

      <div className="relative">

        <img src={bannerUrl} alt="backgroundimage" className="w-full h-60 object-cover"/>

        <button className="absolute top-2 right-2 bg-gray-800 text-white p-2 rounded-full hover:bg-gray-600">
          <label htmlFor="banner-upload" className="cursor-pointer">
            <FaCamera size={24}/>
          </label>
          <input type="file" id="banner-upload" accept="image/*" className="hidden" onChange={handleBannerChange} />
        </button>

      </div>
      {/*channel logo*/}

      <div className="flex items-center ml-4 mt-[2rem]">

        <img src={profileUrl} alt="channellogo" className="w-40 h-40 object-cover rounded-full border-white relative"  />

        <button className="relative -ml-[6rem] z-10 mt-[9rem] bg-gray-800 text-white p-2 rounded-full hover:bg-gray-600">
          <label htmlFor="profile-upload" className="cursor-pointer">
            <FaCamera size={24}/>
          </label>
          <input type="file" id="profile-upload" accept="image/*" className="hidden" onChange={handleProfileChange} />
        </button>

        <div className="ml-4 mt-4">
          <h1 className="text-2xl font-bold ml-[4rem]">Mr.Fool </h1>
          <p className="ml-[4rem]">Follower : 8</p>
          <p className="mt-2 ml-[4rem]">
            ''The Fool that doesn’t belong to this era;<br />
              The Mysterious Ruler above the Gray Fog;<br />
              The King of Yellow and Black who wields good luck.'' <br />
          </p>
          <button className="ml-[4rem] mt-4 bg-red-600 text-white py-2 px-4 rounded hover:bg-red-500 ">Follow</button>
        </div>
      </div>


      <Tabs/>
    </div>
  )
}

export default Profile