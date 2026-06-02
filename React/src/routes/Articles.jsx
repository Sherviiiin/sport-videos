import {useEffect , useState} from "react";

import { Header } from "../components/Header";
import { Footer } from "../components/Footer";

import api from "../api/server"
import Moment from 'moment';

import image3 from "../basketball-7.png"




export const Articles = (props) => {
    //console.log(props.user)

    function handleClick(event , hre) {
        //console.log(props.user)
        event.preventDefault();
        if (props.user !== '' || props.user !== 'Admin'){
            // اینجا باید پراپس.یوزرز رو بهمراه زمان دقیق الان در دیتابیس ذخیره کنی
            // و همینطور اچ ار ای رو که ایدی اون ویدیو هست رو ذخیره کنی
            api.post("/AddVisit",{
                "UserId": props.user,
                "VideoLink": `${hre}`
              }).then((res) => {
                  
                window.location.href = document.getElementById(`${hre}`).href
            })
        }
    }

    const [formState , setFormState] = useState('Volleyball')

    const API = "YouTube API";
    const [videosState , setVideosState] = useState([])
    useEffect(()=>{
        console.log(formState)

        var fetchUrl

        if (formState == 'Volleyball'){
            fetchUrl = `https://www.googleapis.com/youtube/v3/search?q=Volleyball&key=${API}&part=snippet,id&maxResults=4`;
        } else if (formState == 'Basketball'){
            fetchUrl = `https://www.googleapis.com/youtube/v3/search?q=Basketball&key=${API}&part=snippet,id&maxResults=4`;
        } else if (formState == 'Football'){
            fetchUrl = `https://www.googleapis.com/youtube/v3/search?q=Football&key=${API}&part=snippet,id&maxResults=4`;
        } else if (formState == 'Tennis'){
            fetchUrl = `https://www.googleapis.com/youtube/v3/search?q=Tennis&key=${API}&part=snippet,id&maxResults=4`;
        } else if (formState == 'Badminton'){
            fetchUrl = `https://www.googleapis.com/youtube/v3/search?q=Badminton&key=${API}&part=snippet,id&maxResults=4`;
        } else if (formState == 'Baseball'){
            fetchUrl = `https://www.googleapis.com/youtube/v3/search?q=Baseball&key=${API}&part=snippet,id&maxResults=4`;
        } else if (formState == 'Archery'){
            fetchUrl = `https://www.googleapis.com/youtube/v3/search?q=Archery&key=${API}&part=snippet,id&maxResults=4`;
        } else if (formState == 'Cricket'){
            fetchUrl = `https://www.googleapis.com/youtube/v3/search?q=Cricket&key=${API}&part=snippet,id&maxResults=4`;
        } else if (formState == 'Golf'){
            fetchUrl = `https://www.googleapis.com/youtube/v3/search?q=Golf&key=${API}&part=snippet,id&maxResults=4`;
        } else if (formState == 'Handball'){
            fetchUrl = `https://www.googleapis.com/youtube/v3/search?q=Handball&key=${API}&part=snippet,id&maxResults=4`;
        } else if (formState == 'IceHockey'){
            fetchUrl = `https://www.googleapis.com/youtube/v3/search?q=IceHockey&key=${API}&part=snippet,id&maxResults=4`;
        } else if (formState == 'Billiards'){
            fetchUrl = `https://www.googleapis.com/youtube/v3/search?q=Billiards&key=${API}&part=snippet,id&maxResults=4`;
        } else if (formState == 'RockClimbing'){
            fetchUrl = `https://www.googleapis.com/youtube/v3/search?q=RockClimbing&key=${API}&part=snippet,id&maxResults=4`;
        } else if (formState == 'Rugby'){
            fetchUrl = `https://www.googleapis.com/youtube/v3/search?q=Rugby&key=${API}&part=snippet,id&maxResults=4`;
        } else if (formState == 'Skydiving'){
            fetchUrl = `https://www.googleapis.com/youtube/v3/search?q=Skydiving&key=${API}&part=snippet,id&maxResults=4`;
        } else if (formState == 'Snowboarding'){
            fetchUrl = `https://www.googleapis.com/youtube/v3/search?q=Snowboarding&key=${API}&part=snippet,id&maxResults=4`;
        }
        
        fetch(fetchUrl).then((res)=> res.json()).then((resJSON)=>{
    
            const result = resJSON.items.map(doc=>({
                ...doc,
                videoLink: `https://www.youtube.com/embed/${doc.id.videoId}`
            }))
    
            setVideosState(result)
        })

    }, [formState])


    return (
        <>
        <Header user={props.user} userSet={props.userSet}/>
        
        
        <div className="container-fluid pt-4  " style={{backgroundColor: "rgb(255, 253, 240)"}}>

            <div className="container my-4">
                <div className="row justify-content-center align-items-center">
                    <form action="">
                        <select value={formState} className="px-3 py-2 bg-secondary text-white"
                        name="sports" id="select"
                        style={{borderRadius: "8px", border: "none"}}
                        onChange={(e) => {
                            setFormState(e.target.value)
                        }}>
                            <option value="Volleyball">Volleyball</option>
                            <option value="Basketball">Basketball</option>
                            <option value="Football">Football</option>
                            <option value="Tennis">Tennis</option>
                            <option value="Badminton">Badminton</option>
                            <option value="Baseball">Baseball</option>
                            <option value="Archery">Archery</option>
                            <option value="Cricket">Cricket</option>
                            <option value="Golf">Golf</option>
                            <option value="Handball">Handball</option>
                            <option value="IceHockey">IceHockey</option>
                            <option value="Billiards">Billiards</option>
                            <option value="RockClimbing">RockClimbing</option>
                            <option value="Rugby">Rugby</option>
                            <option value="Skydiving">Skydiving</option>
                            <option value="Snowboarding">Snowboarding</option>
                        </select>
                    </form>
                </div>
            </div>
            

            <div className="row justify-content-center align-items-center">
              
                <div className="col-sm-12 col-md-10 row">
                    {videosState.map((item)=>{
                        return(
                            <>
                            <div className="col-md-3 mb-2" >
                                <a href={`/Single/${item.id.videoId}/${item.snippet.title}/${item.snippet.publishedAt}`} id={`${item.id.videoId}`} className="text-decoration-none text-body" target="_blank" onClick={(e) => handleClick(e , item.id.videoId)}>
                                    <img className="img-fluid m-2" src={item.snippet.thumbnails.medium.url} alt="" style={{borderRadius:"11px"}}/>
                                    <p className="ml-3" style={{fontWeight: "bold"}}>{item.snippet.title}</p>
                                    <p className="ml-3">{Moment(item.snippet.publishedAt).format('yyyy/MM/d')} | {Moment(item.snippet.publishedAt).format('hh:mm:ss')}</p>
                                </a>
                            </div>
                            </>
                        )
                    })}
                </div>
              
              

            </div>

            <div className="row justify-content-center align-items-center">
                <div className="col-6">
                    <img src={image3} className="img-fluid" />
                </div>
                
            </div>
            
        </div>

        <Footer/>
        </>
    )
}
