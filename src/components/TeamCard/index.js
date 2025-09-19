import {Link} from 'react-router-dom'

import './index.css'

const TeamCard = props => {
  const {teamDetails} = props
  const {id, name, teamImageURL} = teamDetails

  return (
    <li>
      <Link to={`/team-matches/${id}`} className="item-link">
        <img className="item-image" src={teamImageURL} alt={name} />
        <p className="item-topic">{name}</p>
      </Link>
    </li>
  )
}

export default TeamCard
