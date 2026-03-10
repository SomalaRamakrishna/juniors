import { Link } from "react-router-dom";



function Home() {

  return (
    <>
     <h1>This is Demo Application</h1>
     <Link to="/web1">
        <button>Webpage1</button>
      </Link>
     <Link to="/web2">
        <button>Webpage2</button>
      </Link>
     <Link to="/web3">
        <button>Webpage3</button>
      </Link>
    </>
  )
}
export default Home;