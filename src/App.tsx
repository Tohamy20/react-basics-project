
import {  Ban  } from 'lucide-react'
import './App.css'
import Alert from './components/Ui/Alert/Alert'

const App = () => {
  return(
    <div>
      <Alert type={"alert-error"} icon={<  Ban size={20} /> } title={"something went wrong"} >
      <p>
        lore ipsum dolor sit amet consectetur {" "} <a href="/">adipisicing</a> elit. Minima 
      </p>
      </Alert>
      
      <Alert type={"alert-info"} icon={<  Ban size={20} /> } title={"something went wrong"} 
      description={"lore ipsum dolor sit amet consectetur adipisicing elit. Minima "} />
      <Alert type={"alert-default"} icon={<  Ban size={20} /> } title={"something went wrong"} 
      description={"lore ipsum dolor sit amet consectetur  adipisicing elit. Minima"} />
      <Alert type={"alert-warning"} icon={<  Ban size={20} /> } title={"something went wrong"} 
      description={"lore ipsum dolor sit amet consectetur adipisicing elit. Minima "} />
      <Alert type={"alert-success"} icon={<  Ban size={20} /> } title={"something went wrong"} 
      description={"lore ipsum dolor sit amet consectetur adipisicing elit. Minima "} />

    </div>
  )
}

export default App
