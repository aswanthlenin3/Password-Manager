import {useState} from 'react'
import './App.css'

const App = () => {
  const [passwords, setPasswords] = useState([])
  const [website, setWebsite] = useState('')
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [search, setSearch] = useState('')
  const [showPasswords, setShowPasswords] = useState(false)

  const addPassword = e => {
    e.preventDefault()

    const newPassword = {
      id: Date.now(),
      website,
      username,
      password,
    }

    setPasswords([...passwords, newPassword])

    setWebsite('')
    setUsername('')
    setPassword('')
  }

  const deletePassword = id => {
    const updatedList = passwords.filter(each => each.id !== id)
    setPasswords(updatedList)
  }

  const filteredPasswords = passwords.filter(each =>
    each.website.toLowerCase().includes(search.toLowerCase()),
  )

  return (
    <div className="app-container">
      <img
        className="logo"
        src="https://assets.ccbp.in/frontend/react-js/password-manager-logo-img.png"
        alt="app logo"
      />

      <div className="top-container">
        <div className="form-container">
          <h1 className="heading">Add New Password</h1>

          <form onSubmit={addPassword}>
            <div className="input-container">
              <img
                src="https://assets.ccbp.in/frontend/react-js/password-manager-website-img.png"
                alt="website"
                className="input-icon"
              />
              <input
                type="text"
                placeholder="Enter Website"
                value={website}
                onChange={e => setWebsite(e.target.value)}
              />
            </div>

            <div className="input-container">
              <img
                src="https://assets.ccbp.in/frontend/react-js/password-manager-username-img.png"
                alt="username"
                className="input-icon"
              />
              <input
                type="text"
                placeholder="Enter Username"
                value={username}
                onChange={e => setUsername(e.target.value)}
              />
            </div>

            <div className="input-container">
              <img
                src="https://assets.ccbp.in/frontend/react-js/password-manager-password-img.png"
                alt="password"
                className="input-icon"
              />
              <input
                type="text"
                placeholder="Enter Password"
                value={password}
                onChange={e => setPassword(e.target.value)}
              />
            </div>

            <button className="add-btn" type="submit">
              Add
            </button>
          </form>
        </div>

        <img
          className="top-image"
          src="https://assets.ccbp.in/frontend/react-js/password-manager-lg-img.png"
          alt="password manager"
        />
      </div>

      <div className="bottom-container">
        <div className="password-header">
          <div className="count-container">
            <h1 className="heading">Your Passwords</h1>
            <p className="count">{filteredPasswords.length}</p>
          </div>

          <div className="search-container">
            <img
              src="https://assets.ccbp.in/frontend/react-js/password-manager-search-img.png"
              alt="search"
              className="search-icon"
            />
            <input
              type="search"
              placeholder="Search"
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
          </div>
        </div>

        <hr />

        <div className="show-password">
          <input
            type="checkbox"
            checked={showPasswords}
            onChange={() => setShowPasswords(!showPasswords)}
          />
          <p>Show Passwords</p>
        </div>

        {filteredPasswords.length === 0 ? (
          <div className="no-passwords">
            <img
              src="https://assets.ccbp.in/frontend/react-js/no-passwords-img.png"
              alt="no passwords"
              className="no-password-img"
            />
            <p>No Passwords</p>
          </div>
        ) : (
          <ul className="password-list">
            {filteredPasswords.map(each => (
              <li key={each.id} className="password-item">
                <div className="details">
                  <p>{each.website}</p>
                  <p>{each.username}</p>

                  {showPasswords ? (
                    <p>{each.password}</p>
                  ) : (
                    <img
                      src="https://assets.ccbp.in/frontend/react-js/password-manager-stars-img.png"
                      alt="stars"
                      className="stars"
                    />
                  )}
                </div>

                <button
                  type="button"
                  data-testid="delete"
                  className="delete-btn"
                  onClick={() => deletePassword(each.id)}
                >
                  <img
                    src="https://assets.ccbp.in/frontend/react-js/password-manager-delete-img.png"
                    alt="delete"
                  />
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  )
}

export default App
