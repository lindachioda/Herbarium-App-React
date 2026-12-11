//PAGINA DX!!

import type { PlantDescriptionPageProps } from "../../types/Plant";

import { PageWrapper, DescriptionPage, PageLabel, PlantTitle, ScientificName, PageNumber, DecorativeLine, PlantInformation, DeleteButton } from "./PlantSpread.styles";



const PlantDescriptionPage = ({ plant, pageNumber, onDelete }: PlantDescriptionPageProps) => {
  
    return (
    <PageWrapper>
      <DescriptionPage>
        <PageLabel>Scheda botanica</PageLabel>

        <div>
          <PlantTitle>{plant.name}</PlantTitle>
          <ScientificName>{plant.scientificName}</ScientificName>
        </div>

        <DecorativeLine />

        <PlantInformation>
          <h3>Famiglia botanica</h3>
          <p>{plant.family}</p>
        </PlantInformation>

        <PlantInformation>
          <h3>Habitat</h3>
          <p>{plant.habitat}</p>
        </PlantInformation>

        <PlantInformation>
          <h3>Periodo di fioritura</h3>
          <p>{plant.floweringPeriod}</p>
        </PlantInformation>

        <DecorativeLine />

        <PlantInformation>
          <h3>Descrizione</h3>
          <p>{plant.description}</p>
        </PlantInformation>

        <PlantInformation>
          <h3>Proprietà e curiosità</h3>
          <p>{plant.properties}</p>
        </PlantInformation>

        {onDelete && (
          <DeleteButton
            type="button"
            onClick={onDelete}
            aria-label={`Elimina ${plant.name} dal tuo Herbarium`}
          >
            ✕ Elimina
          </DeleteButton>
        )}

        <PageNumber>
          — {String(pageNumber).padStart(3, "0")} —
        </PageNumber>
      </DescriptionPage>
    </PageWrapper>
  )
}

export default PlantDescriptionPage;
