//frontespizio stile
import styled from "styled-components";

export const IndexPageWrapper = styled.section`
  width: 100%;
  height: 100%;
  box-sizing: border-box;
  padding: 35px 32px;
  display: flex;
  flex-direction: column;

  position: relative;
  isolation: isolate;

  background: linear-gradient(
    to right,
    #e8ddc6 0%,
    #cdbd9f 50%,
    #e8ddc6 100%
  );

  color: #493b2d;
  overflow: hidden;

  /* BORDO ESTERNO SINISTRO */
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
    pointer-events: none;
    z-index: 5;
  }

  /* BORDO ESTERNO DESTRO */
  &::after {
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
    pointer-events: none;
    z-index: 5;
  }

  @media (max-width:800px) {
   padding: 20px 35px;
  }
`;

export const IndexTitle = styled.h1`
  font-family: Georgia, serif;
  font-size: 20px;
  font-weight: 400;
  font-style: italic;
  letter-spacing: 3px;
  text-align: center;
  margin-bottom: 8px;
  margin-top: 10px;

  @media (max-width:800px) {
    font-size: 15px;
    margin-top: 0px;
  }
`;

export const IndexSubtitle = styled.p`
  font-family: Georgia, serif;
  font-size: 10px;
  font-style: italic;
  text-align: center;
  color: #806b4a;
  letter-spacing: 1px;

  @media (max-width:800px) {
    font-size: 8px;
  }
`;

export const IndexOrnament = styled.div`
  width: 65%;
  height: 1px;
  background: #bba77f;
  margin: 20px auto;
  flex-shrink: 0;

  @media (max-width:800px) {
    margin: 10px auto;
  }
`;

export const PlantList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
  flex: 1;
  justify-content: center;
`;

export const PlantIndexEntry = styled.div`
  display: flex;
  align-items: baseline;
  gap: 8px;
  width: 100%;
  font-family: Georgia, serif;
`;

export const PlantIndexName = styled.div`
  display: flex;
  flex-direction: column;
  flex-shrink: 0;
  line-height: 1.8;

  span {
    font-size: 12px;
    font-style: italic;
    color: #493b2d;
  }

  small {
    font-size: 8px;
    font-style: italic;
    color: #806b4a;
  }

  @media (max-width:800px) {
     span {
    font-size: 10px;
    font-style: italic;
    color: #493b2d;
    }
     small {
    font-size: 5px;
    font-style: italic;
    color: #806b4a;
   }
  }
`;

export const IndexDots = styled.div`
  flex: 1;
  min-width: 10px;
  border-bottom: 1px dotted #a99776;
`;

export const IndexPageNumber = styled.span`
  font-family: Georgia, serif;
  font-size: 13px;
  font-style: italic;
  color: #806b4a;
  flex-shrink: 0;

  @media (max-width:800px) {
    font-size: 10px;
  }
  
`;

export const IndexFooter = styled.span`
  text-align: center;
  font-family: Georgia, serif;
  font-size: 11px;
  font-style: italic;
  letter-spacing: 2px;
  color: #806b4a;
  margin-top: 0px;

  @media (max-width:800px) {
    font-size: 8px;
  }
`;
