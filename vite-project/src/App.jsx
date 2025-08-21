import Card from "./components/Card";
import "./App.css";

function App() {
  return (
    <div className="App">
      <header>
        <h1>Hi, I'm Akash👋</h1>
        <p>Welcome to my simple portfolio card site</p>
      </header>

      <div className="cards-container">
        <Card
          title="Coding"
          description="I enjoy solving problems and building web apps."
          image="https://via.placeholder.com/200?text=Coding"
        />
        <Card
          title="Music"
          description="I love playing guitar and exploring different rhythms."
          image="https://via.placeholder.com/200?text=Music"
        />
        <Card
          title="Nature"
          description="I like hiking and exploring forests 🌲."
          image="https://via.placeholder.com/200?text=Nature"
        />
        <Card
          title="Learning"
          description="Currently diving into React and Computer Science fundamentals."
          image="https://via.placeholder.com/200?text=Learning"
        />
      </div>
    </div>
  );
}

export default App;
