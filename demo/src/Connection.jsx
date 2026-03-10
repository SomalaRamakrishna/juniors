import axios from "axios";
import { useEffect, useState } from "react";

function Home() {
  const [msg, setMsg] = useState("");
   const [msg2, setMsg2] = useState("");
    const fetch=async ()=>{
            const res= await axios.get("http://localhost:5000/message");
            console.log(res);
            console.log(res.data.message);
            setMsg(res.data.message);
    }
    const postFunc= async()=>{
            const res = await axios.post("http://localhost:5000/sent", {
            name: "ram"
            });
            setMsg2(res.data.message);
    }
  useEffect( () => {
   fetch();
   postFunc();
  }, []);

  return (
    <>
      <h1>{msg}</h1>
      <h1>{msg2}</h1>
    </>
  );
}

export default Home;