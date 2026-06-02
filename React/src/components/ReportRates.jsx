import { useEffect, useState } from "react"
import api from "../api/server"
import Moment from 'moment';

export const ReportRates = (props) => {
    // محتوای درون کنسول لاگ، همون ایدی کاربر مورد نظر ادمینه
    // این پراپس.یوزر رو که همون ایدی کاربره باید بدی به بکند اطلاعات امتیاز هایی که داده رو دربیاری
    console.log(props.user)

    const [rate, setRate] = useState()

    useEffect(() => {
        api.get("/Scores/" + props.user).then((res) => {
            setRate(res.data)
        })
    }, []);

    const handleClickBackToList = (e) => {

        props.state('admin')

        console.log('admin')

    }
    return (
        <div className="container-fluid mt-5">

            <div className="row justify-content-center align-items-center my-3">
                <div className="form-group px-3 py-2">

                    <button className="btn btn-secondary" style={{ fontSize: "14px" }} onClick={(e) => handleClickBackToList(e)}>Back to List</button>
                </div>

            </div>


            <div className="row justify-content-center align-items-center">

                <div className="col-sm-12 col-md-10 row">
                    <table className="table">
                        <thead>
                            <tr>

                                <th>User Name</th>
                                <th className="text-danger">Rates on Videos</th>
                                <th>Videos that User has Rated on</th>
                                <th>Rate Date & Time</th>
                            </tr>
                        </thead>
                        <tbody id="user-seenVideos">
                            {rate == null ? "null" : rate.map((item) => {
                                return (
                                    <tr>

                                        <td>{item.User.Username}</td>
                                        <td>{item.Score}</td>
                                        <td><a href="/Single" target="_blank"><img src={`http://img.youtube.com/vi/${item.VideoLink}/0.jpg`} alt="vidThumbnail" className="rounded" style={{ width: "150px" }} /></a></td>
                                        <td>{item.Date == null ? "" : Moment(item.Date).format('yyyy/MM/d')}<br/>{item.Date == null ? "" : Moment(item.Date).format('hh:mm:ss')}</td>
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