import React, { useState } from 'react';
import './Country.css';
//⚡ visited btn --> parameter add
const Country = ({ country, handleVisitedCountries, handleVisitedFlag }) => {
  const [visited, setVisited] = useState(false);
  //   console.log(country.area.area);
  //   console.log(handleVisitedCountries);

  const handleVisited = () => {
    //✔️ basic system 01
    // if (visited) {
    //   setVisited(false);
    // } else {
    //   setVisited(true);
    // }

    //✔️ second system 02
    // setVisited(visited ? false : true);

    //✔️ third system 03
    setVisited(!visited);

    //⚡ visited btn
    handleVisitedCountries(country);
  };

  return (
    // <div className={`country border-lg text-center $${visited ? 'country-visited' : 'country-not-visited' }`}>

    <div className={`country ${visited && 'country-visited'}`}>
      <img src={country?.flags?.flags?.png} alt={country.flags.flags.alt} />
      <h3>Name: {country.name.common}</h3>
      <p>Population: {country.population.population}</p>
      <p>
        Area: {country.area.area}{' '}
        {country.area.area > 300000 ? 'Big Country' : 'Small Country'}
      </p>
      <button onClick={handleVisited}>
        {visited ? 'Visited' : 'Not Visited'}
      </button>

      <button
        onClick={() => {
          handleVisitedFlag(country?.flags?.flags?.png);
        }}
      >
        Add Visited Flag
      </button>
    </div>
  );
};

export default Country;
