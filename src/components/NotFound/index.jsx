import {Link} from 'react-router-dom'

import './index.css'

const NotFound = () => (
  <div className="not-found-container">
    <h1 className="error-code">404</h1>

    <h1 className="not-found-heading">
      Page Not Found
    </h1>

    <p className="not-found-description">
      The page you are looking for does not exist
      or has been moved.
    </p>

    <Link to="/">
      <button
        type="button"
        className="back-button"
      >
        Back to Menu
      </button>
    </Link>
  </div>
)

export default NotFound