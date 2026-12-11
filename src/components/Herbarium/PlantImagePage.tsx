//PAGINA SX

import type { PlantImagePageProps } from "../../types/Plant";
//importa da PlantStyled:
import { PageWrapper, IllustrationPage, PageLabel, PlantImageWrapper, PlantName, PageNumber } from "./PlantSpread.styles";


const PlantImagePage = ({ plant, pageNumber}: PlantImagePageProps) => {

  return (
    <PageWrapper>
      <IllustrationPage>
        <PageLabel>Herbarium · Botanical plate</PageLabel>

        <PlantImageWrapper>
          <img src={plant.image} 
               alt={`Illustrazione botanica ${plant.name}`}
               loading="lazy"
               decoding="async"/>
        </PlantImageWrapper>

        <PlantName>{plant.name}</PlantName>

        <PageNumber>
          TAVOLA N. {String(pageNumber).padStart(3, "0")}
        </PageNumber>
      </IllustrationPage>
    </PageWrapper>
  )
}

export default PlantImagePage;
