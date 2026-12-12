import styled from "styled-components";
import { Link } from "react-router-dom";
import { GiFern } from "react-icons/gi";
//theme:
import theme from "../styles/theme";
import { useAuth } from "../context/useAuth";
import useTitle from "../use.Title";

//CREO COMPONENTI COPERTINA:

//main styled sfondo legno:
const HomeWrapper = styled.main`
  min-height: 100vh;
  width: 100%;

  background-image:
    linear-gradient(
      rgba(30, 20, 12, 0.15),
      rgba(30, 20, 12, 0.15)
    ),
    url("images/wood.jpg");

  background-size: cover;
  background-position: center center;
  background-repeat: no-repeat;

  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;

  padding: 5px 20px 15px;
  
  position: relative;
  overflow: hidden;


`;

//cover libro
const BookCover = styled.section`
  /* DESKTOP */
   width: 400px;
   height: 600px;

/* MOBILE */
@media (max-width: 800px) {
  width: min(92vw, 400px);
  height: auto;
  aspect-ratio: 2 / 3;
  max-height: 68vh;
}

  position: relative;
  display: flex;
  justify-content: center;
  align-items: center;

  padding: 35px;


  //immagine texture cover
  background:
  linear-gradient(
    to right,
    rgba(0, 0, 0, 0.55) 0%,
    rgba(0, 0, 0, 0.30) 8%,
    rgba(0, 0, 0, 0.10) 22%,
    transparent 40%
  ),
  url("images/book-cover.jpg");

  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;

  /* rilegatura dorata */
  border: 4px solid #B59A65;
  border-radius: 5px 18px 18px 5px;

  box-shadow:
    0 25px 45px rgba(0, 0, 0, 0.45),
    8px 8px 0 #382B23,
    10px 10px 0 #B59A65,
    inset 5px 0 10px rgba(0, 0, 0, 0.4),
    inset -3px 0 8px rgba(255, 255, 255, 0.08);

  /* dorso libro */
  &::before {
    content: "";
    position: absolute;
    top: 0;
    left: 0;

    width: 22px;
    height: 100%;

    //sfondo img
    background:
     linear-gradient(
       to right,
       rgba(0, 0, 0, 0.55) 0%,
       rgba(0, 0, 0, 0.30) 8%,
       rgba(0, 0, 0, 0.10) 52%,
          transparent 40%
     ),
    url("images/book-cover.jpg");

    background-size: cover;
    background-position: center;
    background-repeat: no-repeat;

    border-right: 2px solid #B59A65;
    border-radius: 4px 0 0 4px;
  }

  /* corinice */
  &::after {
    content: "";
    position: absolute;
    inset: 18px 16px 18px 30px;

    border: 1px solid #B59A65;
    opacity: 0.8;

    pointer-events: none;
  }

  @media (max-width: 600px) {
    padding: 25px;
  }

  
`;

//interno cover
const CoverContent = styled.div`
  width: 100%;
  height: 100%;
//verticali
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: space-evenly;

  text-align: center;
  color: ${theme.colors.cream};

  position: relative;
  z-index: 1;

  @media (max-width:500px) {
    padding-top: 33px;
    padding-bottom: 33px;
  }
`;

const CollectionLabel = styled.span`
  font-size: 11px;
  font-weight: 600;
  margin-left: 20px;

  letter-spacing: 4px;
  color: ${theme.colors.gold};
  text-transform: uppercase;

  @media (max-width: 800px) {
    font-size: 8px;
    letter-spacing: 2.5px;
  }
`;

const Title = styled.h1`
  font-family: Georgia, serif;
  font-size: clamp(25px, 8vw, 30px);
  font-weight: 400;
  letter-spacing: 7px;
  margin-left: 18px;

  display: flex;
  align-items: center;
  justify-content: center;

  color: ${theme.colors.cream};

  text-shadow: 2px 3px 5px rgba(0, 0, 0, 0.4);

  span {
    font-size: 0.6em;
    color: ${theme.colors.gold};
    font-weight: 700;
  }

  @media (max-width: 800px) {
    letter-spacing: 3px;
    margin-bottom: 8px;
  }
`;

const Subtitle = styled.p`
  font-family: Georgia, serif;
  font-style: italic;
  
  font-size: 15px;
  margin-left: 20px;

  color: ${theme.colors.parchment};
  letter-spacing: 1px;

  @media (max-width: 800px) {
    font-size: 12px;
  }
`;

const BotanicalDecoration = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
  margin-left: 9px;

  color: ${theme.colors.gold};

  svg {
    width: 105px;
    height: 105px;
    stroke-width: 0.8;
  }

  @media (max-width: 800px) {
    svg {
    width: 65px;
    height: 65px;
    stroke-width: 0.5;
    }
  }
`;

const Ornament = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;

  color: ${theme.colors.gold};
  font-size: 17px;
  font-weight: 600;
  margin-left: 20px;

  &::before,
  &::after {
    content: "";
    width: 45px;
    height: 1px;
    background: ${theme.colors.gold};
  }

  @media (max-width: 800px) {
    font-size: 12px;
  }
`;

//bottone di apertura
const OpenButton = styled(Link)`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 12px;

  padding: 15px 25px;
  margin-left: 20px;

  @media (max-width: 800px) {
    padding: 15px 10px;
    font-size: 10px;
  }

  border: 1px solid ${theme.colors.gold};
  background: transparent;

  color: ${theme.colors.cream};
  font-size: 12px;
  letter-spacing: 2px;
  text-transform: uppercase;

  transition: all 0.35s ease;

  &:hover {
    background: ${theme.colors.gold};
    color: ${theme.colors.darkGreen};
    transform: translateY(-3px);
  }
`;

const Volume = styled.span`
  color: ${theme.colors.gold};
  font-size: 10px;
  font-weight: 600;
  letter-spacing: 3px;
  margin-left: 20px;

  @media (max-width: 800px) {
    font-size: 8px;
  }
`;








const Home = () => {

  useTitle("Home")

  const { user } = useAuth();

  const username =
    user?.user_metadata?.username || "BOTANIST";

  return (
    <HomeWrapper>

      <BookCover>
        <CoverContent>

          <CollectionLabel>
            The botanical collection
          </CollectionLabel>

          <Ornament>✧</Ornament>

          <Title> <span>☽</span>HERBARIUM<span>☾</span></Title>

          <Subtitle>
            Un viaggio nel mondo delle piante
          </Subtitle>

          <BotanicalDecoration>
            <GiFern />
            <Ornament>❧</Ornament>
          </BotanicalDecoration>

          <OpenButton to="/herbarium">
            Sfoglia le tue piante
            <span>→</span>
          </OpenButton>

          <Volume>
            COLLEZIONE DI · {username}
          </Volume>

        </CoverContent>
      </BookCover>

    </HomeWrapper>
  )
}

export default Home;