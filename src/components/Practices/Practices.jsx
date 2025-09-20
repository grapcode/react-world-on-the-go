import React, { use, useState } from 'react';
import Practice from './Practice';
import './Practices.css';

const Practices = ({ countriesPromise }) => {
  const countriesData = use(countriesPromise);
  const countries = countriesData.countries;
  // console.log(countries);

  // ⚡ Total country count
  const [visitedCountries, setVisitedCountries] = useState([]);

  const handleVisitedCountries = (country) => {
    // console.log('handle visited country clicked', country);
    const newVisitedCountries = [...visitedCountries, country];
    setVisitedCountries(newVisitedCountries);
  };

  // ⚡ Add btn flag
  const [visitedFlags, setVisitedFlags] = useState([]);

  const handleVisitedFlag = (flag) => {
    // console.log('visitedFlag', flag);
    const newVisitedFlags = [...visitedFlags, flag];
    setVisitedFlags(newVisitedFlags);
  };

  return (
    <div>
      <h1>Hello BD: {countries.length}</h1>

      {/* // ⚡ Total country count */}
      <h2>Total Country Visited: {visitedCountries.length}</h2>
      <h2>Total Flags Visited: {visitedFlags.length}</h2>
      <ol>
        {visitedCountries.map((country) => (
          <li key={country.cca3.cca3}> {country.name.common}</li>
        ))}
      </ol>

      <div className="visited-flags">
        {visitedFlags.map((flag, index) => (
          <img key={index} src={flag}></img>
        ))}
      </div>

      <div className="practiceGrid">
        {countries.map((country) => (
          <Practice
            key={country.cca3.cca3}
            country={country}
            handleVisitedCountries={handleVisitedCountries}
            handleVisitedFlag={handleVisitedFlag}
          ></Practice>
        ))}
      </div>
    </div>
  );
};

export default Practices;
