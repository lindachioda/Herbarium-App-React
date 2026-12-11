//struttura JSX e i dati

import type { PlantSpreadProps } from "../../types/Plant";
import PlantImagePage from "./PlantImagePage";
import PlantDescriptionPage from "./PlantDescriptionPage";

const PlantSpread = ({ plant, pageNumber }: PlantSpreadProps) => {
  return (
    <>
      <PlantImagePage
        plant={plant}
        pageNumber={pageNumber}
      />

      <PlantDescriptionPage
        plant={plant}
        pageNumber={pageNumber + 1}
      />
    </>
  )
}

export default PlantSpread;
