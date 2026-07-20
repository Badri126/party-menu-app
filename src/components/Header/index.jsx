import Cookies from 'js-cookie'
import {Link, withRouter} from 'react-router-dom'
import './index.css'


const Header = props => {

    const savedRecipes = JSON.parse(
    Cookies.get('savedRecipes') || '[]',
    )

    const recipesCount = savedRecipes.length
    
    const onClickLogout = () => {
    const {history} = props
    Cookies.remove('party_menu_token')
    history.replace('/signin')
    }

  return (
    <nav className="header">
      <div className="logo-container">
        <h1 className="logo-heading">Party Menu</h1>
        <br/>
        <p className="welcome-text">Welcome, Admin User</p>
      </div>
      <div className="nav-items">
        <Link to="/saved-recipes" className="saved-link">
          <button type="button" className="saved-btn">
            Saved Recipes {recipesCount!==0 && <span className='countResipies'>{recipesCount}</span>}
          </button>
        </Link>
        <button
          type="button"
          className="logout-btn"
          onClick={onClickLogout}
        >
          Logout
        </button>
      </div>
    </nav>
  )
}

export default withRouter(Header)