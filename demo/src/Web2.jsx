import { Link } from "react-router-dom";
import Connection from "./Connection";


function Web2() {
  return (
    <>
     
     <h1>This is webpage 2</h1>
     <Connection />
     <Link to="/">
        <button>Home</button>
      </Link>
    </>
  )
}

export default Web2;
