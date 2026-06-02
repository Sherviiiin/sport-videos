import {useEffect , useState} from "react";
import api from '../api/server'
import image from "../basketball-7.png"


export const Login = (props) => {

    const handleSubmitClick = (e) => {

        e.preventDefault()
        const logUsername = document.getElementById('log-name').value
        const logPass = document.getElementById('log-pass').value

        if(logUsername==="" && logPass===""){
            alert("این کلا خالیه که! پس با چی میخوای وارد شی؟!")
        } else if(logUsername===""){
            alert("یوزرنیم خالیه! از فالگیر بپرسم کی هستی؟!")
        } else if(logPass===""){
            alert("پسورد خالیه! عره پسر اینجه اونجه نیه.")
        } else {
            // اینجا باید
            
            // یوزرنیم و پسورد رو گرفتم
            // بجای کنسول.لاگ پایین، اینا رو با با اطلاعات توی بکند مقایسه کن
            // اگه مساوی بودن ترو برگردون و اگه نبودن فالس برگردون
            //console.log(logUsername , logPass)
            
            api.post("/Login",{
                "Username":logUsername,
                "Password":logPass
            }).then((res) => {
                props.user(res.data.Id)
                alert("ورود به حساب کاربری با موفقیت انجام شد.")
                window.location = "/"
            }).catch(e => {
                alert("کاربر یافت نشد")
            });


            // کارت برای تنظیمات که تموم شد، کامنت خط پایین رو بردار
            //window.location = "/"
        }
    }


    
    return (
        <div className="container-fluid bg-warning" style={{backgroundColor: "rgb(255, 123, 0)"}}>
            <div className="row justify-content-center align-items-center" style={{height: "100vh"}}>
                <div className=" login-container  bg-light p-5" style={{ width: "1000px", height: "500px"}}>
                    
                    <div className="row">
                        <div className="col-sm-4 " >
                            <div className=" p-4" style={{borderRadius: "5px", backgroundColor: "rgb(140, 140, 140)"}}>
                                <form >
                                    <h2 className="text-center mb-4" style={{fontWeight: "bold"}}>Login</h2>
                                    <div className="form-group">
                                        <label for="username">User Name:</label>
                                        <input type="text" id="log-name" className="form-control" placeholder="enter username" style={{border: "none"}} />
                                    </div>
                                    <div className="form-group">
                                        <label for="password">Password:</label>
                                        <input type="password" id="log-pass" className="form-control" placeholder="enter password" style={{border: "none"}} />
                                    </div>

                                    <button type="submit" formAction="#" className="btn btn-primary btn-block"
                                    onClick={(e) => handleSubmitClick(e)}
                                    >Enter your account</button>
                                    
                                    <button formAction={"/SignIn"}
                                    className=" btn btn-primary btn-block"
                                    style={{fontSize: "13px"}}
                                    >Don't have an account? Click here</button>

                                    

                                </form>
                            </div>
                            
                        </div>
                        
                        <div className="col-sm-8 d-none d-sm-inline" style={{paddingTop: "60px"}}>
                            <img src={image} alt="" className="img-fluid " />
                        </div>
                    </div>
                    
                </div>
            </div>
        </div>
    )
}
