import { NavLink } from "react-router-dom";
import { CaseStudy } from "../../pages/CaseStudy";

export const Headers = () => {
  return(
    <header>
      <div className="container">
        <div className="grid navabar">
          <div>
          <NavLink to="/">
            <h1>TestKase </h1>
          </NavLink>
          </div>
          <nav>
            <ul>
              <li>
                <NavLink to="/">Home</NavLink>
              </li>
              <li>
                <NavLink to="/features">Features</NavLink>
              </li>
              <li>
                <NavLink to="casestudy">CaseStudy</NavLink>
              </li>
              <li>
                <NavLink to="integration">Integration</NavLink>
              </li>
              <li>
                <NavLink to="pricing">Prices</NavLink>
              </li>
              <li>
                <NavLink to="api-documentation">ApiDocumentation</NavLink>
              </li>
            </ul>
          </nav>
        </div>

      </div>
    </header>
  )
};