import styled from "styled-components";
import { Link } from "react-router-dom";
import theme from "../styles/theme";
import { useState } from "react";
import { FiMenu, FiX } from "react-icons/fi";


const TopBar = styled.header`
  position: fixed;
  top: 0;
  left: 0;

  width: 100%;
  box-sizing: border-box;
  padding: 20px 5%;

  display: flex;
  align-items: center;

  color: ${theme.colors.cream};

  background: rgb(38 30 23 / 0%);

  z-index: 1000;
`;

const HomeLink = styled(Link)`
  font-size: 13px;
  letter-spacing: 3px;
  color: ${theme.colors.cream};
  text-decoration: none;

  &:hover {
    color: ${theme.colors.gold};
  }
`;

const MenuButton = styled.button`
  display: none;
  background: transparent;
  border: none;
  color: ${theme.colors.cream};
  font-size: 25px;
  cursor: pointer;
  padding: 0;

  @media (max-width: 800px) {
    display: flex;
    margin-left: auto;
  }
`;

//menu tenda
const NavLinks = styled.nav<{ $isOpen: boolean }>`
  display: flex;
  align-items: center;
  gap: 30px;
  margin-left: auto;

  @media (max-width: 800px) {
    display: ${({ $isOpen }) => ($isOpen ? "flex" : "none")};
    position: absolute;
    top: 100%;
    right: 5%;

    flex-direction: column;
    align-items: flex-start;
    gap: 20px;

    padding: 25px;
    min-width: 150px;

    background: #223326;
    border: 1px solid ${theme.colors.gold};
    border-radius: 4px;
    box-shadow: 0 8px 20px rgba(0, 0, 0, 0.4);
  }
`;

const LoginLink = styled(Link)`
  font-size: 13px;
  letter-spacing: 1px;
  color: ${theme.colors.cream};
  text-decoration: none;
  transition: color 0.3s ease;

  &:hover {
    color: ${theme.colors.gold};
  }
`;

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <TopBar>
      <HomeLink to="/">☽ HERBARIUM ☾</HomeLink>

      <MenuButton
        onClick={() => setIsOpen(!isOpen)}
        aria-label={isOpen ? "Chiudi menu" : "Apri menu"}
        aria-expanded={isOpen}
      >
        {isOpen ? <FiX /> : <FiMenu />}
      </MenuButton>

      <NavLinks $isOpen={isOpen}>
        <LoginLink to="/login" onClick={() => setIsOpen(false)}>
          ACCEDI
        </LoginLink>

        <LoginLink to="/register" onClick={() => setIsOpen(false)}>
          REGISTRATI
        </LoginLink>

        <LoginLink to="/profile" onClick={() => setIsOpen(false)}>
          ACCOUNT
        </LoginLink>

        <LoginLink to="/add-plant" onClick={() => setIsOpen(false)}>
          ADD PLANT
        </LoginLink>
      </NavLinks>
    </TopBar>
  );
};

export default Navbar;
