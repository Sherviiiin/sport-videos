import React , {useEffect , useState} from 'react'
import { RouterProvider, createBrowserRouter } from "react-router-dom";

import {Home} from "./routes/Home.jsx"
import {Articles} from "./routes/Articles.jsx"
import {Single , loader as articleLoader } from "./routes/Single.jsx"
import {Login} from "./routes/Login.jsx"
import {SignIn} from "./routes/SignIn.jsx"
import {Admin} from "./routes/Admin.jsx"


export const App = () =>{
    const [currentUserState, setCurrentUserState] = useState(() => {
        // از local storage برای بازیابی مقدار state استفاده می‌کنیم
        const savedCount = localStorage.getItem('count');
        return savedCount ? JSON.parse(savedCount) : 0;
    });
    const currentUserStateCallBack = (state) =>{
        setCurrentUserState (state)
    }
    // از useEffect برای ذخیره مقدار state در local storage استفاده می‌کنیم
    useEffect(() => {
        localStorage.setItem('count', JSON.stringify(currentUserState));
    }, [currentUserState]);


    //const [apiCallState , setAPICallState] = useState(false)

    //const apiCallStateCallBack = (state) =>{
    //    setAPICallState (state)
    //}

    //const [apiCallState , setAPICallState] = useState(() => {
    //    // از local storage برای بازیابی مقدار state استفاده می‌کنیم
    //    const savedCount = localStorage.getItem('APIcount');
    //    return savedCount ? JSON.parse(savedCount) : 0;
    //});
    //const apiCallStateCallBack = (state) =>{
    //    setAPICallState (state)
    //}
    //// از useEffect برای ذخیره مقدار state در local storage استفاده می‌کنیم
    //useEffect(() => {
    //    localStorage.setItem('APIcount', JSON.stringify(apiCallState));
    //}, [apiCallState]);




    //const [apiCallState , setAPICallState] = useState(() => {
    //    // از localStorage برای بازیابی مقدار اولیه استفاده می‌کنیم
    //    const savedValue = window.localStorage.getItem('APIcount');
    //    if (savedValue !== null) {
    //      return parseInt(savedValue);
    //    } else {
    //      return 0;
    //    }
    //});
    ////const apiCallStateCallBack = (state) =>{
    ////    setAPICallState (state)
    ////}
    //useEffect(() => {
    //    // هر زمان که count تغییر کند، آن را در localStorage ذخیره می‌کنیم
    //    window.localStorage.setItem('APIcount', apiCallState);
    //}, [apiCallState]);
//
//
    //const [apiCalled , setAPICalled] = useState('NO')
//
    //const [VolleyballVideos , setVolleyballVideos] = useState([])
    //const [BasketballVideos , setBasketballVideos] = useState([])
    //const [FootballVideos , setFootballVideos] = useState([])
    //const [TennisVideos , setTennisVideos] = useState([])
//
    //useEffect(() => {
//
    //    var b = apiCallState+1
    //    
//
    //    var a = apiCallState%200
    //    if (apiCallState == 0 || a == 0){
    //        const {volleyballResult , basketballResult , footballResult , tennisResult} = youtube()
//
    //        setVolleyballVideos(volleyballResult)
    //        setBasketballVideos(basketballResult)
    //        setFootballVideos(footballResult)
    //        setTennisVideos(tennisResult)
//
    //        localStorage.setItem('volleyballResult', JSON.stringify(volleyballResult));
    //        localStorage.setItem('basketballResult', JSON.stringify(basketballResult));
    //        localStorage.setItem('footballResult', JSON.stringify(footballResult));
    //        localStorage.setItem('tennisResult', JSON.stringify(tennisResult));
//
    //        setAPICalled('CALLED')
    //        setAPICallState(b)
//
    //    } else {
    //        var volleyballResult = localStorage.getItem('volleyballResult');
    //        var basketballResult = localStorage.getItem('basketballResult');
    //        var footballResult = localStorage.getItem('footballResult');
    //        var tennisResult = localStorage.getItem('tennisResult');
//
    //        //volleyballResult = JSON.parse(volleyballResult);
    //        //basketballResult = JSON.parse(basketballResult);
    //        //footballResult = JSON.parse(footballResult);
    //        //tennisResult = JSON.parse(tennisResult);
//
    //        setVolleyballVideos(volleyballResult)
    //        setBasketballVideos(basketballResult)
    //        setFootballVideos(footballResult)
    //        setTennisVideos(tennisResult)
//
    //        setAPICallState(b)
    //    }
//
    //    
    //}, [])

    














    const router = createBrowserRouter([
      {
        path: "/",
        element: <Home user={currentUserState} userSet={currentUserStateCallBack}/>,
      },
      {
        path: "/Videos",
        element: <Articles user={currentUserState} userSet={currentUserStateCallBack} />,
      },
      {
        path: "/Single/:id/:title/:time",
        element: <Single user={currentUserState} />,
        loader: articleLoader,
      },
      {
        path: "/Login",
        element: <Login user={currentUserStateCallBack} />,
      },
      {
        path: "/SignIn",
        element: <SignIn user={currentUserStateCallBack} />,
      },
      {
        path: "/Admin",
        element: <Admin user={currentUserState} />,
      },
    
      
    ]);
    
    return (
        <RouterProvider router={router} />
    )

}

