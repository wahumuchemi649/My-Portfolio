import { useState } from 'react'
import { useEffect } from 'react'
import reactLogo from './assets/react.svg'
import { FaHtml5, FaCss3Alt, FaReact, FaNodeJs } from "react-icons/fa";
import { SiJavascript } from "react-icons/si";
import viteLogo from '/vite.svg'
import picture from './picture.jpg'
import './App.css'



  function Intervals() {
     const values =['Wahu Muchemi is a software engineering student at Kisii University priviledged to be a part of the class of 2027',
      'She is passionate about data analysis and anything that concerns it, machine learning and what the future in AI holds for data science',
      'Consistency, intergrity and showing up are my greatest strongholds. Ready to learn from others'
     ];
     const [index, setIndex]=useState(0)
      useEffect(()=>{

      const interval = setInterval(() => {
      setIndex((prevIndex) => (prevIndex + 1) % values.length);
    }, 5000);

    return ()=>clearInterval(interval)
      },[values.length])

      return <p className='about-description'>{values[index]}</p>
  }

  function Skills(){
    const languages=[

      {
        icon:<FaHtml5/>,
        language:'HTML',
        level:90,
        color:"#e34c26"
      },
      {
        icon:<FaCss3Alt/>,
        language:'Css',
        level:78,
        color:"#e34c26"
      },
      {
        icon:<FaReact/>,
        language:'React',
        level:70,
        color:"#e34c26"
      },
       {
        icon: <SiJavascript/> ,
        language:'javascript',
        level:70,
        color:"#e34c26"
      },
       {
        icon: <FaNodeJs/> ,
        language:'Nodejs',
        level:70,
        color:"#e34c26"
      },
      
    ]
    return(
      <div className='skills-container'>
        <h2>MY SKILLS</h2>
      {languages.map((s,i) => (
        <div>
          <span className='skill-icon'>{s.icon}</span>
          <span className='skill-lang'>{s.language}</span>
           <div className="skill-bar">
            
            <div
              className="skill-fill"
              style={{ width: `${s.level}%`, backgroundColor: s.color }}
            >
              <span className="skill-percent">{s.level}%</span>
            </div>
          </div>
        </div>
      ))}
      </div>
    )
  }

  function Projects(){
    const cards=[
      {
        image:'pic',
        description:"Task To Do(TTD) is a system that is developed to help in time management, it tracks a user's time, suggests priorities and give it's reasonability",
        link:'#'
      },
      {
        image:'pic',
        description:"Task To Do(TTD) is a system that is developed to help in time management, it tracks a user's time, suggests priorities and give it's reasonability",
        link:'#'
      },
      {
        image:'pic',
        description:"Task To Do(TTD) is a system that is developed to help in time management, it tracks a user's time, suggests priorities and give it's reasonability",
        link:'#'
      },
            {
        image:'pic',
        description:"Task To Do(TTD) is a system that is developed to help in time management, it tracks a user's time, suggests priorities and give it's reasonability",
        link:'#'
      }
    ]  
      return (
        <div className='cards-container'>
          {cards.map((card,index)=>(
            <div key={index} className="card">
          <img src={card.image} alt="card" className="card-image" />
          <p className="card-description">{card.description}</p>
          <a href={card.link} className="card-link" target="_blank" rel="noreferrer">
           VIEW LIVE
          </a>
        </div>
          ))
          }
        </div>
      )
  }
export default function App() {
return (
    <>
    <div className='container'>
<div className='imageContainer'>
        <img src={picture} alt='WAHU MUCHEMI' className='picture'/>
      </div>
      <div className='about'>
        <h1>WAHU MUCHEMI</h1>
        <Intervals></Intervals>
      </div>
      </div>
<Skills/>
      <h2><a href='#'>View Projects</a></h2>
      <Projects  />
      <div className='projects'>
<div>

</div>

      </div>
      <footer>
        <p><sup>&copy;</sup> 2025 WAHU MUCHEMI</p>
        <p>Software engineer|Data analyst|Problem solver</p>
        <hr/>
        <h5>Contacts & socials</h5>
        <p><img></img>chelsfavor@gmail.com</p>
        <p><img></img>0783624481</p>
        <p><img></img>All the other links to my socials</p>
        <hr/>
        <p><strong>Built With:</strong>React & Tailwind</p>
        <h4>I do not fear a man who has practised 1000 kicks, I fear a man who has practised 1 kick, 1000 times</h4>
        <p>By: BennyHinn Walubengo</p>
      </footer>
    
      
    </>
  )
}
