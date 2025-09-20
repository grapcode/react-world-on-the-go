import { Suspense } from 'react';
import './App.css';
import Countries from './components/Countries/Countries';
import Practices from './components/Practices/Practices';

// const countriesPromise = fetch(
//   'https://openapi.programming-hero.com/api/all'
// ).then((res) => res.json());

const countriesPromise = fetch(
  'https://openapi.programming-hero.com/api/all'
).then((res) => res.json());

function App() {
  return (
    <>
      <h1>Practices: countries</h1>
      {/* 
      <Suspense fallback={<h3>Loading...</h3>}>
        <Countries countriesPromise={countriesPromise}></Countries>
      </Suspense> */}

      <Suspense fallback={<p>Loading...</p>}>
        <Practices countriesPromise={countriesPromise}></Practices>
      </Suspense>
    </>
  );
}

export default App;
