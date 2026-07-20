import {Component} from 'react'
import {Link} from 'react-router-dom'
import Cookies from 'js-cookie'

import menuData from '../../data/menuData'

import './index.css'

class MenuItemDetails extends Component {
  state = {
    isSaved: false,
  }

  componentDidMount() {
    this.checkRecipeSaved()
  }

  checkRecipeSaved = () => {
    const {match} = this.props
    const {id} = match.params

    const savedRecipeIds = JSON.parse(
      Cookies.get('savedRecipes') || '[]',
    )

    this.setState({
      isSaved: savedRecipeIds.includes(parseInt(id)),
    })
  }

  onClickSaveRecipe = () => {
    const {match} = this.props
    const {id} = match.params

    const recipeId = parseInt(id)

    const savedRecipeIds = JSON.parse(
      Cookies.get('savedRecipes') || '[]',
    )

    if (!savedRecipeIds.includes(recipeId)) {
      const updatedRecipes = [
        ...savedRecipeIds,
        recipeId,
      ]

      Cookies.set(
        'savedRecipes',
        JSON.stringify(updatedRecipes),
        {
          expires: 7,
        },
      )

      this.setState({
        isSaved: true,
      })
    }
  }

  render() {
    const {match} = this.props
    const {id} = match.params

    const recipe = menuData.find(
      eachItem => eachItem.id === parseInt(id),
    )

    if (recipe === undefined) {
      return <h1>Recipe Not Found</h1>
    }

    const {
      name,
      image,
      description,
      fullDescription,
      category,
      isVeg,
      servings,
      ingredients,
    } = recipe

    const {isSaved} = this.state

    return (
      <>

        <div className="recipe-page">
          <div className="recipe-top-bar">
            <Link
              to="/"
              className="back-link"
            >
              ← Back to Menu
            </Link>

            <div className="top-buttons">
              <Link
                to="/saved-recipes"
                className="saved-link"
              >
                <button
                  type="button"
                  className="saved-button"
                >
                  Saved Recipes
                </button>
              </Link>

              <button
                type="button"
                className="save-button"
                onClick={this.onClickSaveRecipe}
                disabled={isSaved}
              >
                {isSaved
                  ? 'Saved'
                  : 'Save Recipe'}
              </button>
            </div>
          </div>

          <div className="recipe-details-container">
            <img
              src={image}
              alt={name}
              className="recipe-image"
            />

            <div className="recipe-content">
              <div className="badge-container">
                <span className="category-badges">
                  {category}
                </span>

                <span
                  className={
                    isVeg
                      ? 'veg-badge'
                      : 'non-veg-badge'
                  }
                >
                  {isVeg
                    ? '🌿 Veg'
                    : '🍗 Non-Veg'}
                </span>
              </div>

              <h1 className="recipe-title">
                {name}
              </h1>

              <p className="recipe-servings">
                {servings}
              </p>

              <p className="recipe-description">
                {description}
              </p>

              <p className="recipe-full-description">
                {fullDescription}
              </p>
            </div>
          </div>
          <div className="ingredients-card">
            <h2 className="ingredients-heading">
              Ingredients
            </h2>
            <ul className="ingredients-list">
              {ingredients.map(each => (
                <li
                  key={each.name}
                  className="ingredient-item"
                >
                  <span>{each.name}</span>
                  <span>{each.quantity}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </>
    )
  }
}

export default MenuItemDetails