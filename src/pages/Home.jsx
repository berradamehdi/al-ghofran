import "./../styles/home.css"
import logo from "./../assets/ghufran-icon-transparent.png"
import { useState } from "react"

const Home = () => {
    const [count,setCount] = useState(0) 
    const [max,setMax] = useState(100) 

    const handleGoal = (value) => {
        if(isFinite(value)){
            const number = Number(value)
            if(Number.isInteger(number)) {
                setMax(number)
            }
        }
    }

    return (
        <div className="container">
            <div className="header">
                <img src={logo} alt="logo" className="logo"/>
                <h1> غُفران </h1>
            </div>
            <h2> أستغفر الله </h2>
            <div className="box-goal">
                <label htmlFor="goal"> هدفي اليومي </label>
                <input type="text" placeholder="..." id="goal" value={max} onChange={(e) => handleGoal(e.target.value)}/>
            </div>
            {(count >= max && max > 0) && <p className="message"> أتممت هدفك اليومي، تقبّل الله منك </p>}
            <div className="result"> {count} </div>
            <h5 className="obj"> من {max} </h5>
            <button className="increment" onClick={() => setCount(count+1)}>
                استغفر
            </button>
            <button className="repeat" onClick={() => setCount(0)}> اعادة </button>
            <div className="box-hadith">
                <p className="hadith"> قال رسول الله ﷺ: «يَا أَيُّهَا النَّاسُ تُوبُوا إِلَى اللَّهِ، فَإِنِّي أَتُوبُ فِي الْيَوْمِ إِلَيْهِ مِائَةَ مَرَّةٍ» </p>
                <p className="info"> رواه مسلم </p>
            </div>
            <div className="copy"> © 2026 Mehdi Berrada · جميع الحقوق محفوظة </div>
        </div>
    )
}

export default Home