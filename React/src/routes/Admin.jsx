import {useState} from "react";

import {ReportAdminList} from "../components/ReportAdminList"
import {ReportSeenVids} from "../components/ReportSeenVids"
import {ReportComments} from "../components/ReportComments"
import {ReportRates} from "../components/ReportRates"


export const Admin = (props) => {

    if (props.user != 1){
        return (
            <>
            <div className="container bg-warning py-5" style={{marginTop: "200px", width: "1000px", borderRadius: "15px"}}>
                <div className="row justify-content-center align-items-center pb-3" >
                    <div>
                        <p>You are NOT allowed to access this page!</p>
                    </div>
                    
                </div>
                <div className="row justify-content-center align-items-center">
                    <a href="/" className="btn btn-dark text-white" style={{borderRadius: "10px"}}>Back to Home page</a>
                </div>
            </div>
            
            </>
        )
    }

    const [adminState , setAdminState] = useState('admin')

    const [targetUserState , setTargetUserState] = useState()

    const adminStateCallBack = (state) =>{
        setAdminState (state)
    }
    const userStateCallBack = (state) =>{
        setTargetUserState (state)
    }

    switch (adminState) {
        case 'admin':
            return (
                <ReportAdminList state={adminStateCallBack} user={userStateCallBack}/>
            )
            break;

        case 'seen-videos':
            return (
                <ReportSeenVids state={adminStateCallBack} user={targetUserState} />
            )
            break;

        case 'comments':
            return (
                <ReportComments state={adminStateCallBack} user={targetUserState} />
            )
            break;
    
        case 'rates':
            return (
                <ReportRates state={adminStateCallBack} user={targetUserState} />
            )
            break;
        
        default:
            break;
    }

}
