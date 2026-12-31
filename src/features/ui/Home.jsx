import CreateUser from "../users/CreateUser";
import Button from "./Button";
import { useSelector } from "react-redux";

function Home() {
  const username = useSelector((state) => state.user.username);
  return (
    <div className="mx-auto my-10 max-w-3xl text-center md:my-16">
      <h1 className="mb-4 text-xl font-semibold tracking-widest text-stone-700 md:text-3xl">
        The best pizza.
        <br />
        <span className="text-yellow-500">
          Straight out of the oven, straight to you.
        </span>
      </h1>
      {!username ? (
        <CreateUser />
      ) : (
        <div>
          <Button type="primary" to="/menu">
            Start ordering, {username}
          </Button>
        </div>
      )}
    </div>
  );
}

export default Home;
