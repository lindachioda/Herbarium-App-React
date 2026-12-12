//FLIP BOOK

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { FlipBook, Page, type Book } from "@openpageflip/react";
import "@openpageflip/core/styles.css";

import PlantIndexPage from "./PlantIndexPage";
import PlantImagePage from "./PlantImagePage";
import PlantDescriptionPage from "./PlantDescriptionPage";

import styled from "styled-components";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/useAuth";
import type { Plant } from "../../types/Plant";
import { supabase } from "../../services/supabase";
import { plantsData } from "../../services/plantsData";
import useTitle from "../../use.Title";

// Container generale
const BookStage = styled.main`
  width: 100%;
  min-height: 100vh;
  box-sizing: border-box;

  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 20px;

  padding: 70px 20px 25px;

  background:
    linear-gradient(
      rgba(25, 43, 34, 0.18),
      rgba(25, 43, 34, 0.18)
    ),
    url("images/wood.jpg");

  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;

  @media (max-width: 800px) {
    justify-content: center;
    gap: 25px;
    padding: 90px 12px 30px;
  }

  @media (max-height: 650px) {
    min-height: 100vh;
  }
`;

// Libro aperto
const BookContainer = styled.div`
  width: min(100%, 1100px);
  height: min(85vh, 700px);

  flex-shrink: 0;
  display: flex;
  justify-content: center;
  align-items: center;

  .herbarium-book {
    width: 100%;
    height: 100%;
  }

  @media (max-width: 800px) {
    width: min(92vw, 400px);
    height: auto;
    aspect-ratio: 2 / 3;
    max-height: 68vh;
  }
`;

// Navigazione
const BookControls = styled.div`
  position: relative;
  z-index: 10;

  display: flex;
  justify-content: center;
  gap: 20px;

  flex-shrink: 0;

  button {
    padding: 10px 22px;
    border: 1px solid #b59a65;
    border-radius: 4px;
    background: #283d30;
    color: #f1e9d8;
    font-family: Georgia, serif;
    cursor: pointer;

    &:hover {
      background: #192b22;
    }
  }

  @media (max-width: 700px) {
    width: 100%;
    gap: 12px;

    button {
      padding: 8px 8px;
      font-size: 12px;
      flex: 1;
      max-width: 120px;
    }
  }
`;

// Pagina introduttiva vuota
const EmptyPage = styled.div`
  width: 100%;
  height: 100%;
  box-sizing: border-box;

  background: linear-gradient(90deg, #e8ddc6, #f2e9d8);
  box-shadow: inset 12px 0 18px -14px rgba(73, 59, 45, 0.45);

  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 20px;

  padding: 30px;
  color: #493b2d;
  font-family: Georgia, serif;
  text-align: center;
`;

//per mobile
const useMobile = () => {
  return useSyncExternalStore(
    (callback) => {
      const media = window.matchMedia("(max-width: 800px)");

      media.addEventListener("change", callback);

      return () => media.removeEventListener("change", callback);
    },
    () => window.matchMedia("(max-width: 800px)").matches,
    () => false
  );
};


const HerbariumBook = () => {

  useTitle("Plants")

  const book = useRef<Book>(null);
  const navigate = useNavigate();
  //mobile
  const isMobile = useMobile();

  const { user } = useAuth();

  const [plants, setPlants] = useState<Plant[]>(plantsData);

  // Pagine dell'indice
  const PLANTS_PER_PAGE = 8;

  const INDEX_PAGES = Math.max(
    2,
    Math.ceil(
      Math.ceil(plants.length / PLANTS_PER_PAGE) / 2
    ) * 2
  )
  //per aggiornare il FlipBook quando cambia il numero delle piante
  const bookKey = plants.map((plant) => plant.id).join("-");

 useEffect(() => {
  const fetchPlants = async () => {
    // Utente non autenticato: mostro il catalogo iniziale
    if (!user) {
      setPlants(plantsData);
      return;
    }

    // 1 prendo le piante nascoste dall'utente
    const { data: hiddenPlants, error: hiddenError } = await supabase
      .from("hidden_plants")
      .select("plant_id")
      .eq("user_id", user.id)

    if (hiddenError) {
      console.error("Error fetching hidden plants:", hiddenError);
      return;
    }
    const hiddenIds = new Set(
      (hiddenPlants ?? []).map((plant) => plant.plant_id)
    )

    // 2 filtro il catalogo 
    const visibleInitialPlants = plantsData.filter(
      (plant) => !hiddenIds.has(plant.id)
    );

    // 3recupero le piante personali
    const { data, error } = await supabase
      .from("plants")
      .select("*")
      .eq("user_id", user.id);

    if (error) {
      console.error("Error fetching user plants:", error);
      return;
    }

    //4 converto le piante personali in Plant
    const userPlants: Plant[] = await Promise.all(
      (data ?? []).map(async (plant) => {
        let imageUrl = "";

        if (plant.image_path) {
          const { data: imageData, error: imageError } =
            await supabase.storage
              .from("plant-images")
              .createSignedUrl(plant.image_path, 60 * 60);
          if (imageError) {
            console.error("Error loading plant image:", imageError);
          } else {
            imageUrl = imageData.signedUrl;
          }
        }
        return {
          id: String(plant.id),
          name: plant.common_name,
          scientificName: plant.scientific_name,
          family: plant.family,
          description: plant.description,
          habitat: plant.habitat,
          floweringPeriod: plant.flowering_period,
          properties: plant.properties,
          image: imageUrl,
          user_id: plant.user_id,
          imagePath: plant.image_path,
        }
      })
    )

    // 5 unisco le piante tutte
    setPlants([...visibleInitialPlants, ...userPlants]);
  };

  fetchPlants();
}, [user]);

//ELIMINA PIANTA
const handleDeletePlant = async (plant: Plant) => {
  if (!user) {
    alert("Devi accedere per modificare il tuo Herbarium.");
    return
  }
  const confirmed = window.confirm(
    `Vuoi davvero eliminare "${plant.name}" dal tuo Herbarium?`
  )

  if (!confirmed) return

  //CASO 1: pianta iniziale
  if (plant.user_id === null) {
    const { error } = await supabase
      .from("hidden_plants")
      .insert({
        user_id: user.id,
        plant_id: plant.id,
      });

    if (error) {
      console.error("Error hiding initial plant:", error)
      alert("Impossibile eliminare la pianta. Riprova.")
      return;
    }
  }

  //CASO 2: pianta personale
  else {
    const { error } = await supabase
      .from("plants")
      .delete()
      .eq("id", plant.id)
      .eq("user_id", user.id);

    if (error) {
      console.error("Error deleting user plant:", error)
      alert("Impossibile eliminare la pianta. Riprova.")
      return
    }

    //elimino anche l'immagine dal database
    if (plant.imagePath) {
      const { error: imageError } = await supabase.storage.from("plant-images").remove([plant.imagePath])
      if (imageError) {
        console.error("Error deleting plant image:", imageError);
      }
    }
  }

  //aggiorno il libro
  setPlants((currentPlants) =>
    currentPlants.filter((item) => item.id !== plant.id)
  )
}

  // Ascolta i cambi di pagina
  //useEffect(() => {
    //const currentBook = book.current;
    //if (!currentBook) return;
    //setCurrentPage(currentBook.page);
    //const unsubscribe = currentBook.on("flip", (event) => {
      //setCurrentPage(event.page);
    //});

    //return unsubscribe;
  //}, [bookKey]);

  return (
    <BookStage>
      <BookContainer>
        <FlipBook
        key={bookKey}
        ref={book}
        width={400}
        height={600}
        size="stretch"
        layout={isMobile ? "single" : "auto"}
        className="herbarium-book">
          {[
            // Pagine dell'indice
            ...Array.from(
              { length: INDEX_PAGES },
              (_, pageIndex) => {
                const startIndex =
                  pageIndex * PLANTS_PER_PAGE;

                return (
                  <Page key={`index-${pageIndex + 1}`}>
                    {startIndex < plants.length ? (
                      <PlantIndexPage
                        plants={plants}
                        pageNumber={pageIndex + 1}
                        startIndex={startIndex}
                        plantsPerPage={PLANTS_PER_PAGE}
                        totalIndexPages={INDEX_PAGES}
                      />
                    ) : (
                      <EmptyPage>
                        <span
                          style={{
                            fontSize: "11px",
                            letterSpacing: "4px",
                            color: "#806b4a",
                            textTransform: "uppercase",
                          }}
                        >
                          Welcome to
                        </span>

                        <h1
                          style={{
                            fontFamily: "Georgia, serif",
                            fontSize: "clamp(25px, 4vw, 38px)",
                            fontWeight: 400,
                            fontStyle: "italic",
                            margin: 0,
                          }}
                        >
                          My Herbarium
                        </h1>

                        <div
                          style={{
                            width: "50px",
                            height: "1px",
                            background: "#b59a65",
                          }}
                        />

                        <p
                          style={{
                            fontSize: "14px",
                            lineHeight: 1.8,
                            color: "#806b4a",
                          }}
                        >
                          A collection of botanical discoveries,
                          <br />
                          memories and natural wonders.
                        </p>

                        <span
                          style={{
                            fontSize: "25px",
                            color: "#806b4a",
                          }}
                        >
                          ❧
                        </span>
                      </EmptyPage>
                    )}
                  </Page>
                );
              }
            ),

            // Pagine delle schede botaniche
            ...plants.flatMap((plant, index) => {
              const imagePageNumber =
                INDEX_PAGES + index * 2 + 1;

              return [
                <Page key={`${plant.id}-image`}>
                  <PlantImagePage
                    plant={plant}
                    pageNumber={imagePageNumber}
                  />
                </Page>,

                <Page key={`${plant.id}-description`}>
                  <PlantDescriptionPage
                    plant={plant}
                    pageNumber={imagePageNumber + 1}
                    onDelete={() => handleDeletePlant(plant)}
                  />
                </Page>,
              ];
            }),
          ]}
        </FlipBook>
      </BookContainer>

      <BookControls>
        <button
          type="button"
          onClick={() => { const page = book.current?.page ?? 0
            if (page <= 0) {
              navigate("/")
             } else {
                 book.current?.flipPrev();
             }
          }}
        >
          ← Precedente
        </button>

        <button
          type="button"
          onClick={() => book.current?.flipNext()}
        >
          Successiva →
        </button>
      </BookControls>
    </BookStage>
  );
};

export default HerbariumBook;
