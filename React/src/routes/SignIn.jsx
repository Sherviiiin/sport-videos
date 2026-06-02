import {useEffect , useState} from "react";
import api from '../api/server'
import image from "../football-9.png"


export const SignIn = (props) => {

    const handleSubmitClick = (e) => {

        e.preventDefault()
        const SignUsername = document.getElementById('sign-name').value
        const SignPass = document.getElementById('sign-pass').value

        if(SignUsername==="" && SignPass===""){
            alert("برای ثبت نام، لطفا یک یوزرنیم و یک پسورد وارد کن.")
        } else if(SignUsername===""){
            alert("برای کامل شدن ثبت نام فقط کافیه یک یوزرنیم هم بنویسی.")
        } else if(SignPass===""){
            alert("برای کامل شدن ثبت نام فقط کافیه یک پسورد هم بنویسی.")
        } else {
            // اینجا باید
            //props.user(logUsername)

            // یوزرنیم و پسورد رو گرفتم
            // بجای کنسول.لاگ پایین، اینا رو با با اطلاعات توی بکند مقایسه کن
            // برعکس لاگین، اینجا اگه مساوی بودن فالس برگردون و اگه نبودن ترو برگردون
            //console.log(SignUsername , SignPass)

            api.post("/SignIn",{
                "Username":SignUsername,
                "Password":SignPass
            }).then((res) => {
                    alert("ثبت نام با موفقیت انجام شد.")
                    window.location.href = "/Login"
            }).catch(e => {
                alert("خطا")
            });


            // کارت برای تنظیمات که تموم شد، کامنت خط پایین رو بردار
            //window.location = "/Login"
        }
    }


    return (
        <div className="container-fluid " style={{backgroundColor: "rgb(113, 154, 207)"}}>
            <div className="row justify-content-center align-items-center" style={{height: "100vh"}}>
                <div className="bg-light p-5" style={{ width: "1000px", height: "500px"}}>
                    
                    <div className="row">

                        <div className="col-sm-7 d-none d-sm-inline" >
                            <img src={image} alt="" className=" img-responsive" width={380} style={{paddingTop: "17px"}}/>
                        </div>


                        <div className="col-sm-5 " >
                            <div className=" p-4" style={{borderRadius: "5px", backgroundColor: "rgb(140, 140, 140)"}}>
                                <form>
                                    <h2 className="text-center mb-4" style={{fontWeight: "bold"}}>Sign In</h2>
                                    <div className="form-group">
                                        <label for="username">User Name:</label>
                                        <input type="text" className="form-control" id="sign-name" placeholder="enter username" style={{border: "none"}} />
                                    </div>
                                    <div className="form-group">
                                        <label for="password">Password:</label>
                                        <input type="password" className="form-control" id="sign-pass" placeholder="enter password" style={{border: "none"}} />
                                    </div>
                                    
                                    <button type="submit" formAction={"#"}
                                    className="btn btn-primary btn-block"
                                    onClick={(e) => handleSubmitClick(e)}
                                    >Create your account</button>
                                    
                                    <button formAction={"/Login"} className="btn btn-primary btn-block" style={{fontSize: "14px"}}>Already have an account? Click here</button>

                                </form>
                            </div>
                            
                        </div>
                        
                        
                    </div>
                    
                </div>
            </div>
        </div>
    )

}
