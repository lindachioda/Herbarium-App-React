

import type { PlantIndexPageProps } from "../../types/Plant";

import { IndexPageWrapper, IndexTitle, IndexSubtitle, IndexOrnament, PlantList, PlantIndexEntry, PlantIndexName, IndexDots, IndexPageNumber, IndexFooter } from "./PlantIndexPage.styles";



const PlantIndexPage = ({ plants, pageNumber, startIndex, plantsPerPage, totalIndexPages}: PlantIndexPageProps) => {
  const pagePlants = plants.slice(
    startIndex,
    startIndex + plantsPerPage
  );

  return (
    <IndexPageWrapper>
      <IndexTitle>Index Plantarum</IndexTitle>

      <IndexSubtitle>
        Catalogus plantarum · Herbarium
      </IndexSubtitle>

      <IndexOrnament />

      <PlantList>
        {pagePlants.map((plant, index) => {
          const imagePageNumber =
            totalIndexPages +
            (startIndex + index) * 2 +
            1;

          return (
            <PlantIndexEntry key={plant.id}>
              <PlantIndexName>
                <span>{plant.name}</span>
                <small>{plant.scientificName}</small>
              </PlantIndexName>

              <IndexDots />

              <IndexPageNumber>
                {imagePageNumber}
              </IndexPageNumber>
            </PlantIndexEntry>
          );
        })}
      </PlantList>

      <IndexOrnament />

      <IndexFooter>
        — {String(pageNumber).padStart(3, "0")} —
      </IndexFooter>
    </IndexPageWrapper>
  );
};

export default PlantIndexPage;
