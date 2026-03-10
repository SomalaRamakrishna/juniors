import { Link } from "react-router-dom";

function Web1() {
  return (
    <>
      <h1>This is webpage 1</h1>

      <Link to="/">
        <button>Home</button>
      </Link>
    </>
  );
}

export default Web1;