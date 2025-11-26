import './App.css';
import { useEffect } from 'react';
function App() {
  useEffect(()=>{
    console.log(process.env.REACT_APP_API_KEY || 'xyaz1123')
  },[])
  return (
    <div className="App">
  
    </div>
  );
}

export default App;
