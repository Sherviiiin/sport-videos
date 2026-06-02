import {useEffect , useState} from "react";
import { useLoaderData } from "react-router-dom";
import api from "../api/server"

import Moment from 'moment';

import star from "../star.png"

import {Footer} from "../components/Footer"

export function loader({ params }) {
    const { id , title , time } = params;
    return { id , title , time };
  }
export const Single = (props) => {
    const { id , title , time } = useLoaderData();

    console.log(id)
    const [score, setScore] = useState()

    useEffect(()=>{
        api.get("/Video/GetScore?link=" + id).then((r) => {
            setScore(r.data)
        })
    },[score])

    const [commentState , setCommentState] = useState()

    useEffect(()=>{
        api.get("/Video/Comments?link=" + id).then((r) => {
            setCommentState(r.data)
            console.log(commentState)

        })
    }, [])

    function rate(e , rateNum){

        e.preventDefault()

        // امتیاز رو اینجا در ریت نام گرفتم
        // بجای کنسول زیر، کد های لازمش رو بنویس

        // و طوری بنویس که اگه مثلا کاربر این شماره به  قبلااین ویدیو امتیاز داده بود
        // بیاد و این امتیاز جدیده این کاربر برای این ویدیو رو
        // جایگزین امتیاز قبلی این کاربر برای این ویدیو بکنه

        console.log(id);
        api.post("/AddScore",{
            "UserId": props.user,
            "Score": rateNum,
            "VideoLink": id
          }).then((res) => {
            api.get("/Video/GetScore?link=" + id).then((r) => {
                setScore(r.data)
                document.getElementById("txtRate").innerHTML = r.data;
            })
          });
        console.log(rateNum)

    }


    

    function comment(e){

        e.preventDefault()
        const text = document.getElementById('comment-text').value
        

        if (props.user === 1){
            alert("ادمین سایت نمیتونه کامنت بذاره!")
        } else if(text===""){
            alert("برای کامنت گذاشتن، لطفا متن مورد نظرت رو در قسمت کامنت بنویس.")
        } else {
            // اینجا بجای کنسول زیر،
            // متن کامنت رو برای ذخیره کردن، به بکند و دیتابیس بفرست
            console.log(text)

            api.post("/AddComment",{
                "UserId": props.user,
                "Comment": text,
                "VideoLink": id
              }).then((res) => {
                api.get("/Video/Comments?link=" + id).then((r) => {
                    setCommentState(r.data)
                    console.log(commentState)
                })
                document.getElementById('comment-text').value = ""
              })
        }
    }


    
    return (
        <>
        <div className="container py-5">
          <div className="row">
            
            <div className="col-sm-8 row">
                <div className="col-md-12 mb-2 " >

                    <div className="embed-responsive embed-responsive-16by9">
                        <p className="ml-3"></p>
                        <iframe className="embed-responsive-item" style={{borderRadius: "20px"}} src={`https://www.youtube.com/embed/${id}`} title="YouTube video player" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen></iframe>
                        
                    </div>

                    <div className="mx-2 mt-3 mb-2 p-3 border bg-light" style={{borderRadius: "12px"}}>
                        <h5 style={{fontWeight:"bold"}}>{title}</h5>
                        <p>{Moment(time).format('yyyy/MM/d')} | {Moment(time).format('hh:mm:ss')}</p>
                    </div>

                    <div className="mx-2 pt-2 border" style={{borderRadius: "12px", backgroundColor: "aliceblue"}}>
                        <div className="row">
                            <div className="col-sm-8 col-lg-4 ml-2 pt-1">
                                <img src={star} className="img-fluid ml-2" style={{width: "25px"}} onClick={(e) => rate(e,1)} />
                                <img src={star} className="img-fluid ml-1" style={{width: "25px"}} onClick={(e) => rate(e,2)} />
                                <img src={star} className="img-fluid ml-1" style={{width: "25px"}} onClick={(e) => rate(e,3)} />
                                <img src={star} className="img-fluid ml-1" style={{width: "25px"}} onClick={(e) => rate(e,4)} />
                                <img src={star} className="img-fluid ml-1" style={{width: "25px"}} onClick={(e) => rate(e,5)} />
                                
                            </div>

                            <div className="col-lg-6">
                                <p className=" ml-3 pt-1">Video Average Rate: <span id="txtRate">{score == 0 ? "بدون امتیاز":score}</span></p>
                            </div>
                            
                        </div>
                    </div>

                    




                    <div id="comments" className="mx-2 mt-2 py-1 border" style={{borderRadius: "12px", backgroundColor: "aliceblue"}}>
                        <div className=" mx-4 py-1 my-2" style={{borderRadius: "12px"}}>
                            <form className="form-group" action="" onSubmit={comment}>
                                <textarea id="comment-text" className="form-control" placeholder="comment here" style={{borderRadius: "10px", height: "100px", resize: "none", display: "block"}} ></textarea>
                                <button type="submit" className="btn btn-warning mt-1" style={{borderRadius: "10px"}}>comment</button>
                            </form>
                        </div>
                        
                    </div>

                    
                </div>
            </div>
            <div className="col-sm-4">
                <div id="comments" className="mx-2 mt-1 py-1 " style={{borderRadius: "12px", backgroundColor: "aliceblue"}}>
                    {commentState == null ? "بدون کامنت"  : (commentState.map((item) =>{
                        return(
                        <div className=" mx-3 py-1 my-2 border" style={{borderRadius: "12px", backgroundColor: "rgb(255, 245, 230)"}}>
                            <h6 className=" px-3 pt-2 " style={{fontWeight:"bold"}}>{item.User.Username}</h6>
                            <p className=" px-4 " >
                                {item.Comment}
                            </p>
                        </div>
                        )
                    }))}

                    
                </div>
            </div>
            
            

          </div>
        </div>
        <Footer />
        </>
    )
}
