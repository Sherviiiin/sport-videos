import { useEffect, useState } from "react"
import api from "../api/server"
import Moment from 'moment';

export const ReportAdminList = (props) => {


    const [adminUsers, setAdminUsers] = useState()

    useEffect(() => {
        api.get("/AllUser").then((res) => {
            setAdminUsers(res.data)
            console.log(adminUsers)
        })
    }, [])

    const handleOnChange = (e) => {

        const userSearch = document.getElementById('user-report').value

        // اینجا در لحظه و کاراکتر به کاکتر، یوزرنیم رو میگیره
        // یه تابعی بساز که اگه ادمین مثلا amir نوشته بود
        // تابع بیاد و تمام اون استرینگ هایی که توشون amir هست رو برگردونه
        // مثلا amirhossein یا amirreza یا samira
        // اگه دیدی خیلی سخته ولشکن، همون تابع معمولی بنویس یا کلا هرچی نظرته و میتونی بنویس

        // به این توجه کن که در اینجا وقتی فرم خالیه، همه کاربرا باید در لیست نمایش داده بشن
        console.log(userSearch)


        if(userSearch == ""){
            api.get("/AllUser").then((res) => {
                setAdminUsers(res.data);
            })
        }
        else{
            api.get("/AllUser").then((res) => {
                setAdminUsers(res.data);
                const filtered = adminUsers.filter(user => user.Username.includes(userSearch));
                // setAdminUsers(adminUsers.filter(user => user.Username.includes(value)))
                console.log(filtered)
                setAdminUsers(filtered)
            })
        }

    }

    
    const handleClickSeenVids = (e, userId) => {

        props.state('seen-videos')
        props.user(userId)

        console.log('Seen Videos')

    }
    const handleClickComments = (e, userId) => {

        props.state('comments')
        props.user(userId)

        console.log('comments')

    }
    const handleClickRates = (e, userId) => {

        props.state('rates')
        props.user(userId)

        console.log('rates')

    }
    const handleClickEliminateUser = (e, userId) => {

        // دستور پست برای حذف کردن کاربر
        api.get("/DeleteUser/" + userId).then((res) => {
            api.get("/AllUser").then((r) => {
                setAdminUsers(r.data)
                console.log(adminUsers)
            })
        })

    }
    return (
        <div className="container-fluid mt-5">

            <div className="row justify-content-center align-items-center my-3">
                <form action="" onChange={handleOnChange}>
                    <div className="form-group px-3 py-2">

                        <input type="text" className="form-control" id="user-report" placeholder="enter username" />
                    </div>

                </form>
            </div>


            <div className="row justify-content-center align-items-center">

                <div className="col-sm-12 col-md-10 row">
                    <table className="table">
                        <thead>
                            <tr>

                                <th scope="col">Users</th>
                                <th scope="col">Last Login</th>
                                <th scope="col">Sign In Date</th>
                                <th scope="col">Seen Videos</th>
                                <th scope="col">Comments</th>
                                <th scope="col">Rates</th>
                                <th scope="col">Elimination</th>
                            </tr>
                        </thead>
                        <tbody id="user-list">

                            {adminUsers == null ? "بدون کامنت"  : adminUsers.map((item) => {
                                return (
                                    <tr>

                                        <td>{item.Username}</td>
                                        <td>{item.LastLoginDate == null ? "" : Moment(item.LastLoginDate).format('yyyy/MM/d')}<br/>{item.LastLoginDate == null ? "" : Moment(item.LastLoginDate).format('hh:mm:ss')}</td>
                                        <td>{item.SignInDate == null ? "" : Moment(item.SignInDate).format('yyyy/MM/d')}<br/>{item.SignInDate == null ? "" : Moment(item.SignInDate).format('hh:mm:ss')}</td>
                                        <td><button className="btn btn-secondary" style={{ fontSize: "14px" }} onClick={(e) => handleClickSeenVids(e, item.Id)}>Click to see seen videos</button></td>
                                        <td><button className="btn btn-secondary" style={{ fontSize: "14px" }} onClick={(e) => handleClickComments(e, item.Id)}>Click to see comments</button></td>
                                        <td><button className="btn btn-secondary" style={{ fontSize: "14px" }} onClick={(e) => handleClickRates(e, item.Id)}>Click to see rates</button></td>
                                        <td><button className="btn btn-danger" style={{ fontSize: "14px" }} onClick={(e) => handleClickEliminateUser(e, item.Id)}>Eliminate User Account</button></td>
                                    </tr>
                                )
                            })}


                        </tbody>
                    </table>
                </div>

            </div>
        </div>
    )
}