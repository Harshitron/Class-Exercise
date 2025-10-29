
import './App.css'
import Users from './components/Users.jsx'
import { ListProvider } from './context.jsx';


function App() {
  return (
    <ListProvider>
      <Users />
    </ListProvider>
  );
}

export default App
