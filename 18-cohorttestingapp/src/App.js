import React from "react";
import CohortDetails from "./CohortDetails";
import { CohortData } from "./Cohort";
export default function App() {
  return <div>{CohortData.map(c => <CohortDetails key={c.code} cohort={c} />)}</div>;
}
