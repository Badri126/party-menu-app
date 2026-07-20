import {Component} from 'react'
import Cookies from 'js-cookie'

import Header from '../Header'
import FoodCard from '../FoodCard'
import menuData from '../../data/menuData'
import {Link} from 'react-router-dom'
import './index.css'

class SavedRecipes extends Component {
  state = {
    savedRecipes: [],
  } 

  componentDidMount() {
    this.getSavedRecipes()
  } 

  removeRecipe = id => {
  this.setState(prevState => {
    const updatedRecipes = prevState.savedRecipes.filter(
      eachRecipe => eachRecipe.id !== id,
    )

    const updatedRecipeIds = updatedRecipes.map(
      eachRecipe => eachRecipe.id,
    )

    Cookies.set(
      'savedRecipes',
      JSON.stringify(updatedRecipeIds),
      {
        expires: 7,
      },
    )
    return {
      savedRecipes: updatedRecipes,
    }
  })
  }

  getSavedRecipes = () => {
    const savedRecipeIds = JSON.parse(
      Cookies.get('savedRecipes') || '[]',
    )

    const savedRecipes = menuData.filter(eachRecipe =>
      savedRecipeIds.includes(eachRecipe.id),
    )

    this.setState({
      savedRecipes,
    }) 
  }

  renderEmptyView = () => (
    <div className="empty-view">
      <h1 className="empty-heading">
        No saved recipes yet.
      </h1>
      <p className="empty-description">
        Browse the menu and save your favourite recipes.
      </p>
    </div>
  )

  renderRecipesView = () => {
    const {savedRecipes} = this.state

    return (
      <>
      
        <p className="recipes-count">
          {savedRecipes.length} recipes saved
        </p>
        <ul className="food-list">
          {savedRecipes.map(eachRecipe => (
            <FoodCard
              key={eachRecipe.id}
              foodDetails={eachRecipe}
              showRemoveButton
              removeRecipe={this.removeRecipe}
            />
          ))}
        </ul>
      </>
    )
  }

  render() {
    const {savedRecipes} = this.state

    return (
      <>
        <div className="saved-recipes-container">
          <div className="saved-recipes-header">
          <h1 className="saved-heading">
            Saved Recipes
          </h1>
          <Link
          to="/"
          className="back-link"
          >
            Back to Menu
          </Link>
      </div>
          {savedRecipes.length === 0
            ? this.renderEmptyView()
            : this.renderRecipesView()}
        </div>
      </>
    )
  }
}

export default SavedRecipes