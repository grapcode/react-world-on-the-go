import React, { useState } from 'react';
import './Practices.css';

const Practice = ({ country, handleVisitedCountries, handleVisitedFlag }) => {
  //   console.log(country);
  //   console.log(country.flags.flags.png);
  //   console.log(country.population.population);

  //   console.log(handleVisitedCountries);

  const [visited, setVisited] = useState(false);

  const handleVisited = () => {
    // console.log('btn clicked');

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
    handleVisitedCountries(country);
  };

  return (
    // ⚡ country card
    // ⚡ conditional css class
    <div className={`practiceStyle ${visited && 'visited-color'}`}>
      <img src={country?.flags?.flags?.png} alt={country.flags.flags.alt} />
      <h4>Name: {country.name.common}</h4>
      <p>Population: {country.population.population}</p>
      <p>
        Area: {country.area.area}
        <br />
        {/* //⚡ conditional text */}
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

export default Practice;
