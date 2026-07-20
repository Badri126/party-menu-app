import {Component} from 'react'
import Cookies from 'js-cookie'
import {Redirect} from 'react-router-dom'

import './index.css'

class LoginForm extends Component {
  state = {
    email: '',
    password: '',
    showSubmitError: false,
    errorMsg: '',
    isLoading: false,
  }

  onChangeEmail = event => {
    this.setState({email: event.target.value})
  }

  onChangePassword = event => {
    this.setState({password: event.target.value})
  }

  onSubmitSuccess = token => {
    const {history} = this.props

    Cookies.set('party_menu_token', token, {
      expires: 30,
      path: '/',
    })

    history.replace('/')
  }

  onSubmitFailure = errorMsg => {
    this.setState({
      showSubmitError: true,
      errorMsg,
      isLoading: false,
    })
  }

  submitForm = async event => {
    event.preventDefault()

    this.setState({isLoading: true})

    const {email, password} = this.state

    const userDetails = {
      email,
      password,
    }

    const response = await fetch(
      'https://serverless-api-teal.vercel.app/api/auth/signin',
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(userDetails),
      },
    )

    const data = await response.json()

    if (response.ok) {
      this.onSubmitSuccess(data.data.token)
    } else {
      this.onSubmitFailure(data.message)
    }
  }

  render() {
    const {email, password, showSubmitError, errorMsg, isLoading} =
      this.state

    const token = Cookies.get('party_menu_token')

    if (token !== undefined) {
      return <Redirect to="/" />
    }

    return (
      <div className="login-bg">
        <form className="login-card" onSubmit={this.submitForm}>
          <div className="logo-container">
            <h1>🍽</h1>
            <h1 className="logo-heading">Party Menu</h1>
            <p className="subtitle">
              Sign in to explore our delicious menu
            </p>
          </div>
          {showSubmitError && (
            <p className="error-message">{errorMsg}</p>
          )}
          <div className="input-container">
            <label className="input-label" htmlFor="email">
              Email
            </label>

            <input
              id="email"
              type="email"
              className="input-field"
              placeholder="admin@example.com"
              value={email}
              onChange={this.onChangeEmail}
            />
          </div>

          <div className="input-container">
            <label className="input-label" htmlFor="password">
              Password
            </label>

            <input
              id="password"
              type="password"
              className="input-field"
              placeholder="admin123"
              value={password}
              onChange={this.onChangePassword}
            />
          </div>

          <button type="submit" className="login-btn">
            {isLoading ? 'Signing in...' : 'Sign In'}
          </button>

          
        </form>
      </div>
    )
  }
}

export default LoginForm