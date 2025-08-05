import { useUser } from "reactfire";

const App = () => {
  const { data: user } = useUser();

  console.log(user);

  return (
    <div>
      <h1>App</h1>
    </div>
  );
};
export default App;
