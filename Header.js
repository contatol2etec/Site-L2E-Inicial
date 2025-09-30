import React from "react";
import styled from "styled-components";
import { colors } from "../styles";

const HeaderWrapper = styled.header`
  background: ${colors.blue};
  padding: 0 40px;
  height: 80px;
  display: flex;
  align-items: center;
  justify-content: space-between;
`;

const Logo = styled.div`
  font-weight: bold;
  color: ${colors.white};
  font-size: 1.6rem;
`;

const Menu = styled.nav`
  ul { display: flex; gap: 22px; list-style: none; margin: 0; padding: 0; }
  a { color: ${colors.white}; font-weight: 500; }
`;

const CTAButton = styled.a`
  padding: 10px 22px;
  background: ${colors.blueLight};
  color: ${colors.white};
  border-radius: 8px;
  font-weight: 600;
  &:hover { background: ${colors.white}; color: ${colors.blue}; }
`;

export default function Header() {
  return (
    <HeaderWrapper>
      <Logo>L2E</Logo>
      <Menu>
        <ul>
          <li><a href="#inicio">Início</a></li>
          <li><a href="#sobre">Sobre</a></li>
          <li><a href="#servicos">Serviços</a></li>
          <li><a href="#portfolio">Portfólio</a></li>
          <li><a href="#contato">Contato</a></li>
        </ul>
      </Menu>
      <CTAButton href="#contato">Solicitar Proposta</CTAButton>
    </HeaderWrapper>
  );
}
