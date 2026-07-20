import {Link} from 'react-router-dom'

import './index.css'

const FoodCard = props => {
  const {foodDetails,showRemoveButton,removeRecipe} = props
  const {
    id,
    name,
    image,
    description,
    category,
    isVeg,
    servings,
  } = foodDetails

  return (
    <li className="food-card">
      <Link to={`/menu/${id}`} className="food-link">
        <img
          src={image}
          alt={name}
          className="food-image"
        />

        <span
        className={
        isVeg ? 'veg-badge' : 'non-veg-badge'
        }
        >
            {isVeg ? 'VEG' : 'NON-VEG'}
        </span>
        <div className="food-content">
          <div className="food-top-row">
            <span className="category-badge">
              {category.toUpperCase()}
            </span>
          </div>
          <h1 className="food-name">{name}</h1>

          <p className="food-description">
            {description}
          </p>

          <p className="servings">{servings}</p>
          {showRemoveButton && (
            <button
                type="button"
                className="remove-button"
                onClick={e => {
                e.preventDefault()
                removeRecipe(id)
                }}
            >
                Remove
            </button>
            )}
        </div>
      </Link>
    </li>
  )
}

export default FoodCard