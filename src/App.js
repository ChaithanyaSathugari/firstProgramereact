import logo from './logo.svg';
import './App.css';

const Button=(props)=>{
  const {styleCss,chiled} = props
  return (<button className={styleCss} >{chiled}</button>);

  
}

function App() {
  return (
    <div className="main_div_styling">
      <h1>Social Button</h1>
      <div>
        <Button styleCss='like' chiled='Like' />
        <Button styleCss='comment' chiled='Comment' />
        <Button styleCss='share' chiled='Share' />
      </div>
      
      
    </div>
  );
}

export default App;
