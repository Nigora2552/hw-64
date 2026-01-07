import {Link, NavLink} from "react-router-dom";

const ToolBar = () => {
    return (
        <nav className="navbar navbar-expand-lg navbar-light bg-light mb-3">
            <div className="container-fluid">
                <Link to='/' className="navbar-brand" >My Blog</Link>
                <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav"
                        aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
                    <span className="navbar-toggler-icon"></span>
                </button>
                <div className="collapse navbar-collapse justify-content-end" id="navbarNav">
                    <ul className="navbar-nav">
                        <li className="nav-item">
                            <NavLink to='/' className="nav-link active">Home</NavLink>
                        </li>
                        <li className="nav-item">
                            <NavLink to='/new-post' className="nav-link active">Add</NavLink>
                        </li>
                        <li className="nav-item">
                            <NavLink to='/about' className="nav-link active">About</NavLink>

                        </li>
                        <li className="nav-item">
                            <NavLink to='/contacts' className="nav-link active">Contacts</NavLink>
                        </li>
                    </ul>
                </div>
            </div>
        </nav>
    );
};

export default ToolBar;