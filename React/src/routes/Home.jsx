import {useEffect , useState} from "react";

import Moment from 'moment';
import api from "../api/server"

import {Header} from "../components/Header"
import {Footer} from "../components/Footer"


export const Home = (props) => {
    //console.log(props.user)
    
    function handleClick(event , hre) {
        event.preventDefault();
        if (props.user !== '' || props.user !== 'Admin'){
            // اینجا باید پراپس.یوزرز رو بهمراه زمان الان در دیتابیس ذخیره کنی
            // و همینطور اچ ار ای رو که ایدی اون ویدیو هست رو ذخیره کنی

            console.log(props.user);
            api.post("/AddVisit",{
                "UserId": props.user,
                "VideoLink": `${hre}`
              }).then((res) => {
                  
                  window.location.href = document.getElementById(`${hre}`).href
            })
            
        }
    }

    const [volleyballVideos , setVolleyballVideos] = useState([])
    const [basketballVideos , setBasketballVideos] = useState([])
    const [footballVideos , setFootballVideos] = useState([])
    const [tennisVideos , setTennisVideos] = useState([])
    

    const API = "YouTube API";
    
    var fetchVolleyballURL = `https://www.googleapis.com/youtube/v3/search?q=Volleyball&key=${API}&part=snippet,id&order=date&maxResults=2`;
    var fetchBasketballURL = `https://www.googleapis.com/youtube/v3/search?q=basketball&key=${API}&part=snippet,id&order=date&maxResults=2`;
    var fetchFootballURL = `https://www.googleapis.com/youtube/v3/search?q=Football&key=${API}&part=snippet,id&order=date&maxResults=2`;
    var fetchTennisURL = `https://www.googleapis.com/youtube/v3/search?q=Tennis&key=${API}&part=snippet,id&order=date&maxResults=2`;

    useEffect(()=>{
    
        fetch(fetchVolleyballURL).then((res)=> res.json()).then((resJSON)=>{
    
            const result = resJSON.items.map(doc=>({
                ...doc,
                videoLink: `https://www.youtube.com/embed/${doc.id.videoId}`
            }))
    
            setVolleyballVideos(result)
        })

        fetch(fetchBasketballURL).then((res)=> res.json()).then((resJSON)=>{
        
            const result = resJSON.items.map(doc=>({
                ...doc,
                videoLink: `https://www.youtube.com/embed/${doc.id.videoId}`
            }))
        
            setBasketballVideos(result)
        })
        
        fetch(fetchFootballURL).then((res)=> res.json()).then((resJSON)=>{
        
            const result = resJSON.items.map(doc=>({
                ...doc,
                videoLink: `https://www.youtube.com/embed/${doc.id.videoId}`
            }))
        
            setFootballVideos(result)
        })
        
        fetch(fetchTennisURL).then((res)=> res.json()).then((resJSON)=>{
        
            const result = resJSON.items.map(doc=>({
                ...doc,
                videoLink: `https://www.youtube.com/embed/${doc.id.videoId}`
            }))
        
            setTennisVideos(result)
        })
    
    
    },[])

    return (
        <>
        <Header user={props.user} userSet={props.userSet} />
        <div className="container py-5 ">
          <div className="row">
            
            <div className="col-sm-4 mt-1">
                <h3 style={{fontWeight: "bold"}}>Sports:<br/>More Than Just a Game</h3>
                <p className="mt-4">The concept of sports is one of the most captivating and energetic subjects of human interest. Sports promote coordination, effort, discipline, and holistic physical and mental growth. From energetic youngsters to committed seniors, we all have a keen interest in sports events and their values, which transcend borders, cultures, and time.<br/><br/>

                Sports not only help us in building a dream of physical well-being but also act as a means of communication. When we step onto the field, cultural, social, and linguistic differences don't hinder emotional exchanges and connections. Sports can provide a very suitable platform for sharing ideas, experiences, and hopes.<br/><br/>
                
                Every sport has a story; a story of effort, victory, and sometimes defeat. Sports also impart valuable life lessons: discipline, coordination, teamwork, and leadership are just a few examples of these lessons.<br/><br/>
                
                Furthermore, sports are recognized as a means of nourishment for the soul and mind. Sporting activities can help us reduce daily stress, boost our self-confidence, and derive pleasure from the positivity they add to team members or other fans.<br/><br/>
                
                Ultimately, sports are not just a physical activity but a way of life. As humans, we will have a deep connection to this aspect of our activities. Thus, to strengthen these connections, presenting engaging and relevant content on your sports video website can be very effective.
                
                Here's to hoping that this article serves as an engaging and inspiring content piece for your sports video website!
                </p>
            </div>
            <div className="col-sm-8 row">
                {volleyballVideos.map((item)=>{
                    return(
                        <>
                        <div className="col-md-6 mb-2" >
                            <a href={`/Single/${item.id.videoId}/${item.snippet.title}/${item.snippet.publishedAt}`} id={`${item.id.videoId}`} className="text-decoration-none text-body" target="_blank" onClick={(e) => handleClick(e , item.id.videoId)}>
                                <img className="img-fluid m-2" src={item.snippet.thumbnails.medium.url} alt="" style={{borderRadius:"11px"}}/>
                                <p className="ml-3" style={{fontWeight: "bold"}}>{item.snippet.title}</p>
                                <p className="ml-3">{Moment(item.snippet.publishedAt).format('yyyy/MM/d')} | {Moment(item.snippet.publishedAt).format('hh:mm:ss')}</p>
                            </a>
                        </div>
                        </>
                    )
                })}
                {basketballVideos.map((item)=>{
                    return(
                        <>
                        <div className="col-md-6 mb-2" >
                            <a href={`/Single/${item.id.videoId}/${item.snippet.title}/${item.snippet.publishedAt}`} id={`${item.id.videoId}`} className="text-decoration-none text-body" target="_blank" onClick={(e) => handleClick(e , item.id.videoId)}>
                                <img className="img-fluid m-2" src={item.snippet.thumbnails.medium.url} alt="" style={{borderRadius:"11px"}}/>
                                <p className="ml-3" style={{fontWeight: "bold"}}>{item.snippet.title}</p>
                                <p className="ml-3">{Moment(item.snippet.publishedAt).format('yyyy/MM/d')} | {Moment(item.snippet.publishedAt).format('hh:mm:ss')}</p>
                            </a>
                        </div>
                        </>
                    )
                })}
                {footballVideos.map((item)=>{
                    return(
                        <>
                        <div className="col-md-6 mb-2" >
                            <a href={`/Single/${item.id.videoId}/${item.snippet.title}/${item.snippet.publishedAt}`} id={`${item.id.videoId}`} className="text-decoration-none text-body" target="_blank" onClick={(e) => handleClick(e , item.id.videoId)}>
                                <img className="img-fluid m-2" src={item.snippet.thumbnails.medium.url} alt="" style={{borderRadius:"11px"}}/>
                                <p className="ml-3" style={{fontWeight: "bold"}}>{item.snippet.title}</p>
                                <p className="ml-3">{Moment(item.snippet.publishedAt).format('yyyy/MM/d')} | {Moment(item.snippet.publishedAt).format('hh:mm:ss')}</p>
                            </a>
                        </div>
                        </>
                    )
                })}
                {tennisVideos.map((item)=>{
                    return(
                        <>
                        <div className="col-md-6 mb-2" >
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
        </div>
        <Footer />
        </>
    )

    





}
