export const Footer = () => {


    return (
        <footer className=" bg-secondary text-white pt-3">
              <div className="container">
                <div className="row">
                  <div className="col-4 ml-3 mt-4 offset-1">
                    <div>
                        <p className="h5  font-weight-bold">SPORT VIDEOS</p>
                        <p className="mt-1">Thanks for reading!</p>
                    </div>
                  </div>
        
                  <div className="col-4 col-sm-1 ml-auto mr-5">
                    <ul className="list-group list-unstyled">
                        <li className="text-secondary">Links</li>
                        <li className="mt-1"><a className="text-white text-decoration-none" href="/">About</a></li>
                        <li className="mt-1"><a className="text-white text-decoration-none" href="https://www.linkedin.com" target="_blank">Linkedln</a></li>
                        <li className="mt-1"><a className="text-white text-decoration-none" href="https://twitter.com" target="_blank">Twitter/X</a></li>
                        <li className="mt-1"><a className="text-white text-decoration-none" href="/">www.sportvideos.com</a></li>
                    </ul>
                  </div>
                </div>
              </div><br/>
        
              <div className="copy-right ml-3  d-flex justify-content-center" style={{fontSize: "12px"}}>
                <span>© 2024-present NIT Students Group.
                  All Rights Reserved By <a href="/" className="text-dark text-decoration-none">WWW.SPORTVIDEOS.COM</a> .
                </span>
              </div>
        </footer>
    )
}

