import {Link} from 'react-router-dom'
function NavBar(){
    return(
        <>
            <div className='nav'>
                <Link to="/">Home</Link>
                <Link to="/viewreview">Feedback</Link>
            </div>
        </>
    );

}
export default NavBar;