import {BrowserRouter, Route, Switch, Redirect} from 'react-router-dom'
import LoginForm from './components/LoginForm'
import Menu from './components/Menu'
import FoodDetail from './components/FoodDetail'
import SavedRecipes from './components/SavedRecipes'
import NotFound from './components/NotFound'
import ProtectedRoute from './components/ProtectedRoute'

import './App.css'


const App = () => (
  <BrowserRouter>
    <Switch>
      <Route exact path="/signin" component={LoginForm} />
      <ProtectedRoute exact path="/" component={Menu} />
      <Route exact path="/menu/:id" component={FoodDetail} />
      <Route exact path="/saved-recipes" component={SavedRecipes} />
      <Route path="/not-found" component={NotFound} />
      <Redirect to="/not-found" />
    </Switch>
  </BrowserRouter>
)

export default App