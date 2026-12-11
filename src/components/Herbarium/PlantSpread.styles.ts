//styled components di PlantedSpread

import styled from "styled-components";

//contenitore singola pagina:
export const PageWrapper = styled.div`
  width: 100%;
  height: 100%;
  position: relative;
  overflow: hidden;
  box-sizing: border-box;
  background: #e9dfc9;
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.12);
`;

//pag.sx: illustrazione
export const IllustrationPage = styled.section`
  width: 100%;
  height: 100%;
  position: relative;
  isolation: isolate;
  padding: 35px 30px;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: space-between;
  text-align: center;

  background: linear-gradient(
    to right,
    #e8ddc6 75%,
    #cdbd9f 100%
  );

  color: #493b2d;
  overflow: hidden;


  &::before {
    content: "";
    position: absolute;
    top: 0;
    left: 0;
    width: 9px;
    height: 100%;
    background: repeating-linear-gradient(
      to right,
      #b9a783 0px,
      #e8ddc6 2px,
      #d3c3a5 3px,
      #f0e6d3 5px
    );
    box-shadow: 2px 0 5px rgba(65, 45, 25, 0.18);
    z-index: 2;
    pointer-events: none;
  }

  @media (max-width: 600px) {
    padding: 25px 18px;
  }
`;

export const PageLabel = styled.span`
  color: #806b4a;
  font-size: 10px;
  letter-spacing: 3px;
  text-transform: uppercase;

  @media (max-width: 600px) {
    font-size: 8px;
  }
`;

export const PlantImageWrapper = styled.div`
  width: 100%;
  height: 65%;
  display: flex;
  align-items: center;
  justify-content: center;

  img {
    width: 100%;
    height: 100%;
    object-fit: contain;
    mix-blend-mode: multiply;
  }
`;

export const PlantName = styled.h2`
  color: #493b2d;
  font-family: Georgia, serif;
  font-size: clamp(20px, 3vw, 30px);
  font-weight: 400;
  font-style: italic;
`;

export const PageNumber = styled.span`
  color: #806b4a;
  font-family: Georgia, serif;
  font-size: 11px;
  letter-spacing: 2px;

  @media (max-width: 600px) {
    font-size: 8px;
  }
`;



//pag.dx: descrizioni
export const DescriptionPage = styled.section`
  width: 100%;
  height: 100%;
  position: relative;
  isolation: isolate;
  padding: 35px 32px;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  gap: 15px;

  background: linear-gradient(
    to left,
    #e8ddc6 75%,
    #cdbd9f 100%
  );

  color: #493b2d;
  overflow: hidden;

  
  &::before {
    content: "";
    position: absolute;
    top: 0;
    right: 0;
    width: 9px;
    height: 100%;
    background: repeating-linear-gradient(
      to left,
      #b9a783 0px,
      #e8ddc6 2px,
      #d3c3a5 3px,
      #f0e6d3 5px
    );
    box-shadow: -2px 0 5px rgba(65, 45, 25, 0.18);
    z-index: 2;
    pointer-events: none;
  }

  @media (max-width: 800px) {
    padding: 18px 30px;
    gap: 8px;
  }

  @media (min-width: 378px) and (max-width: 499px) {
    padding: 20px 40px;
    gap: 15px;
  }

  @media (min-width: 500px) and (max-width: 800px) {
    padding: 28px 50px;
    gap: 15px;
  }
`;

export const PlantTitle = styled.h1`
  font-family: Georgia, serif;
  font-size: 24px;
  font-weight: 500;
  margin-bottom: 12px;
  margin-top:0px;
  text-align: center;
  letter-spacing: 0.8px;

  @media (max-width: 800px) {
    font-size: 18px;
    margin-bottom: 0px;
    letter-spacing: 0.8px;
  }

  @media (min-width: 378px) and (max-width: 499px) {
    font-size: 20px;
  }

  @media (min-width: 500px) and (max-width: 800px) {
    font-size: 20px;
  }
`;

export const ScientificName = styled.p`
  font-family: Georgia, serif;
  font-style: italic;
  text-align: center;
  color: #806b4a;
  font-size: 14px;

  @media (min-width: 378px) and (max-width: 499px) {
    font-size: 15px;
  }

  @media (min-width: 500px) and (max-width: 800px) {
    font-size: 15px;
  }
`;

export const DecorativeLine = styled.div`
  width: 70%;
  height: 1px;
  flex-shrink: 0;
  background: #bba77f;
  margin: 0 auto;

  @media (max-width: 800px) {
    height: 0.6px;
  }
`;

export const PlantInformation = styled.div`
  display: flex;
  flex-direction: column;

  h3 {
    font-family: Georgia, serif;
    font-size: 11px;
    font-weight: 600;
    color: #493b2d;
  }

  p {
    font-family: Georgia, serif;
    font-size: 10px;
    line-height: 1.7;
    color: #66533d;
  }

   @media (max-width: 800px) {
    h3 {
    font-size: 10px;
    }
    
    p {
    font-size: 7px;
    }
  }

  @media (min-width: 378px) and (max-width: 499px) {
    h3 {
    font-size: 12px;
    }
    
    p {
    font-size: 8px;
    }
  }


  @media (min-width: 500px) and (max-width: 800px) {
   h3 {
    font-size: 12px;
    }
    
    p {
    font-size: 8px;
    }
  }
  
`;


export const DeleteButton = styled.button`
  position: absolute;
  top: 30px;
  left: 320px;
  z-index: 3;

  padding: 5px 9px;
  border: 1px solid #a4775b;
  border-radius: 3px;
  background: transparent;
  color: #8b5540;
  font-family: Georgia, serif;
  font-size: 9px;
  letter-spacing: 0.5px;
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover {
    background: #8b5540;
    color: #f2e9d8;
  }

  @media (max-width: 378px) {
    top: 20px;
    left: 240px;
    font-size: 6px;
    padding: 1px 3px;
  }

  @media (min-width: 378px) and (max-width: 500px) {
    top: 25px;
    left: 280px;
    font-size: 6px;
    padding: 1px 3px;
  }

  @media (min-width: 500px) and (max-width: 800px) {
    top: 25px;
    left: 300px
  }
`;
