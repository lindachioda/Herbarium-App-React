
import styled from "styled-components";
import { Link } from "react-router-dom";
import { GiFern } from "react-icons/gi";
import theme from "../styles/theme";

const FooterWrapper = styled.footer`
  width: 100%;
  box-sizing: border-box;
  padding: 12px;

  background: #223326;

  color: ${theme.colors.cream};
  border-top: 1px solid ${theme.colors.gold};
  
   @media (max-width: 650px) {
    padding: 10px;
  }
`;


const BrandTitle = styled(Link)`
  color: ${theme.colors.gold};
  text-decoration: none;
  font-size: 12px;
  letter-spacing: 3px;
`;


const FooterBottom = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 8px;

  font-size: 11px;
  letter-spacing: 1px;
  opacity: 0.7;
`;

const Footer = () => {
  return (
    <FooterWrapper>
      <FooterBottom>
        <GiFern />
        <span>© {new Date().getFullYear()}<BrandTitle to="/"> ☽ HERBARIUM ☾</BrandTitle></span>
        <GiFern />
      </FooterBottom>
    </FooterWrapper>
  );
};

export default Footer;
