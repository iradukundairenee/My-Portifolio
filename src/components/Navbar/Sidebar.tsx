import { Link } from 'react-router-dom';

const logoStyle = {
  color: 'white',
  marginLeft: '35px',
  textDecoration: 'none',
}

const Sidebar = () => (
  <nav className="sidebar">
  
<div className="sidebar__logo">
  <h1 style={logoStyle}>IRENEE</h1>
</div>


    <ul className="sidebar__list">
    <li className="sidebar__list-item">
        <Link to="/">Home</Link>
      </li>
      <li className="sidebar__list-item">
        <Link to="/about">About</Link>
      </li>
      <li className="sidebar__list-item">
        <Link to="/contact">Contact</Link>
      </li>
    </ul>

    <ul className="sidebar__social">
      <li className="sidebar__social-icon">
        <a href="https://github.com/iradukundairenee" target="_blank" rel="noreferrer">
          <i className="fab fa-github-square"></i>
        </a>
      </li>
      <li className="sidebar__social-icon">
        <a
          href="https://www.linkedin.com/in/irenee-iradukunda-9047231b2/"
          target="_blank"
          rel="noreferrer"
        >
          <i className="fab fa-linkedin"></i>
        </a>
      </li>
    </ul>
  </nav>
);

export default Sidebar;
