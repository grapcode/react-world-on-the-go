import React, { use, useState } from 'react';
import Country from '../Country/Country';
import './Countries.css';

const Countries = ({ countriesPromise }) => {
  // ⚡  add flag btn
  const [visitedFlags, setVisitedFlags] = useState([]);

  // ⚡  visited btn
  const [visitedCountries, setVisitedCountries] = useState([]);

  const handleVisitedCountries = (country) => {
    console.log('handle visited', country);
    const newVisitedCountries = [...visitedCountries, country];
    setVisitedCountries(newVisitedCountries);
  };

  // ⚡  add flag btn
  const handleVisitedFlag = (flag) => {
    // console.log('flag need to be added', flag);
    const newVisitedFlags = [...visitedFlags, flag];
    setVisitedFlags(newVisitedFlags);
  };

  // ⚡  first v1
  const countriesData = use(countriesPromise);
  const countries = countriesData.countries;

  return (
    <div>
      <h1>Hello BD {countries.length}</h1>

      <h3>Total Country Visited: {visitedCountries.length}</h3>
      <h3>Total Flag visited: {visitedFlags.length}</h3>

      <ol>
        {visitedCountries.map((country) => (
          <li key={country.cca3.cca3}>{country.name.common}</li>
        ))}
      </ol>
      <div className="visited-flags-container">
        {visitedFlags.map((flag, index) => (
          <img key={index} src={flag}></img>
        ))}
      </div>
      <div className="countries">
        {countries.map((country) => (
          <Country
            key={country.cca3.cca3}
            country={country}
            // ⚡  visited btn
            handleVisitedCountries={handleVisitedCountries}
            // ⚡  add flag btn
            handleVisitedFlag={handleVisitedFlag}
          ></Country>
        ))}
      </div>
    </div>
  );
};

export default Countries;
