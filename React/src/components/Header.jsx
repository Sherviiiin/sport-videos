export const Header = (props) => {

    return (
        <header className="sticky-top bg-dark">
    
            <div className="container">
                <nav className="navbar">
                    <div className="navbar-nav my-3 d-inline ">
                        <a className="nav-item nav-link h5 font-weight-bold d-inline text-white" href={"/"} alt="Home">SPORT VIDEOS.com</a>
                        <a className="nav-item nav-link ml-3 ml-sm-5 mt-3 text-white d-sm-inline" href={"/Videos"} alt="articles">Videos</a>
                        <a className="nav-item nav-link ml-3 ml-sm-4 text-white d-sm-inline" href={"/Login"} alt="about-me">Login</a>
                        <a className="nav-item nav-link ml-3 ml-sm-4 text-white d-sm-inline" href={"/SignIn"} alt="about-me">Sign In</a>
                        <a className="nav-item nav-link ml-3 ml-sm-4 text-white d-sm-inline" href={"/"} alt="about-me">About Us</a>
                    </div>
                    <div className="navbar-nav ml-auto my-3">
                        <div>
                            <a className="text-decoration-none navbar-nav small text-white font-weight-bold" href={"/Admin"} alt="Admin-Pannel" target="_blank">
                                Admin Pannel
                            </a>
                        </div>
                        {props.user == '' ? <></> :
                        (
                            <div className="mt-1 ml-auto">
                                <a className="text-decoration-none navbar-nav small text-white font-weight-bold" href={"/Admin"} alt="Logout" onClick={(e) => {
                                    e.preventDefault()
                                    props.userSet('')
                                    alert('خروج از حساب کاربری انجام شد.')
                                }}>
                                    Logout
                                </a>
                            </div>
                        )}
                        
                    </div>
                </nav>
            </div>
        
        </header>
    )
}
