import {Component} from 'react'

import menuData from '../../data/menuData'

import Header from '../Header'

import FoodCard from '../FoodCard'

import './index.css'

const categories = ['All', 'Starter', 'Main', 'Sides', 'Desert']

const diets = ['All', 'Veg', 'Non-Veg']


class Menu extends Component {
  state = {
    activeCategory: 'All',
    activeDiet: 'All',
    searchInput: '',
    searchText: '',
  }

  onClickCategory = category => {
    this.setState({
      activeCategory: category,
    })
  }

  onClickDiet = diet => {
    this.setState({
      activeDiet: diet,
    })
  }

  onChangeSearch = event => {
    this.setState({
      searchInput: event.target.value,
    })
  }

  

  onClickSearch = () => {
    const {searchInput} = this.state
    this.setState({
      searchText: searchInput,
    })
  }

  render() {
    const {
      activeCategory,
      activeDiet,
      searchInput,
    } = this.state



  let filteredMenu = menuData

  if (activeCategory !== 'All') {
    filteredMenu = filteredMenu.filter(
      eachItem =>
        eachItem.category.toLowerCase() ===
        activeCategory.toLowerCase(),
    )
  }

  if (activeDiet !== 'All') {
    filteredMenu = filteredMenu.filter(eachItem =>
      activeDiet === 'Veg'
        ? eachItem.isVeg
        : !eachItem.isVeg,
    )
  }

  if (searchInput.trim() !== '') {
  filteredMenu = filteredMenu.filter(eachItem =>
    eachItem.name
      .toLowerCase()
      .includes(searchInput.toLowerCase()),
    )
  }

    return (
      <>
        <div className="menu-container">
          <Header/>
          <div className="filter-card">
            <h1 className="filter-heading">CATEGORY</h1>

            <div className="chips-container">
              {categories.map(each => (
                <button
                  key={each}
                  type="button"
                  className={
                    activeCategory === each
                      ? 'active-chip'
                      : 'chip'
                  }
                  onClick={() =>
                    this.onClickCategory(each)
                  }
                >
                  {each}
                </button>
              ))}
            </div>
            <h1 className="filter-heading">DIET</h1>
            <div className="chips-container">
              {diets.map(each => (
                <button
                  key={each}
                  type="button"
                  className={
                    activeDiet === each
                      ? 'active-chip'
                      : 'chip'
                  }
                  onClick={() =>
                    this.onClickDiet(each)
                  }
                >
                  {each === 'Veg'
                    ? '🌿 Veg'
                    : each === 'Non-Veg'
                    ? '🍗 Non-Veg'
                    : 'All'}
                </button>
              ))}
            </div>
            <div className="search-container">
              <input
                type="search"
                className="search-input"
                placeholder="Search by name (e.g. chicken)"
                value={searchInput}
                onChange={this.onChangeSearch}
              />
              <button
                type="button"
                className="search-button"
                onClick={this.onClickSearch}
              >
                Search
              </button>
            </div>
          </div>

          <p className="items-count">
            {filteredMenu.length} items found
          </p>

          <ul className="food-list">
          {filteredMenu.map(eachItem => (
            <FoodCard
              key={eachItem.id}
              foodDetails={eachItem}
            />
          ))}
        </ul>
        </div>
      </>
    )
  }
}

export default Menu