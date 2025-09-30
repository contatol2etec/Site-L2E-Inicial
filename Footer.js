import React from "react";
import styled from "styled-components";
import { colors } from "../styles";

const FooterSection = styled.footer`
  background: ${colors.blue};
  color: ${colors.grayLight};
  padding: 32px 0;
`;

const FooterWrap = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  display: flex;
  gap: 40px;
  justify-content: space-between;
  flex-wrap: wrap;
`;

const Column = styled.div`
  flex: 1;
  min-width: 150px;
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

const Copy = styled.div`
  text-align: center; color: ${colors.white}; margin-top: 18px;
`;

export default function Footer() {
  return (
    <FooterSection>
      <FooterWrap>
        <Column>
          <h4 style={{color:colors.blueLight}}>L2E Tecnologia Rodoviária</h4>
          <span>Estudos de tráfego com precisão</span>
        </Column>
        <Column>
          <b>Links</b>
          <a href="#inicio" style={{color:colors.grayLight}}>Início</a>
          <a href="#sobre" style={{color:colors.grayLight}}>Sobre</a>
          <a href="#servicos" style={{color:colors.grayLight}}>Serviços</a>
          <a href="#portfolio" style={{color:colors.grayLight}}>Portfólio</a>
          <a href="#contato" style={{color:colors.grayLight}}>Contato</a>
        </Column>
        <Column>
          <b>Contato</b>
          <span>Email: l2etec@gmail.com</span>
          <span>WhatsApp: 48 99932-4253</span>
        </Column>
      </FooterWrap>
      <Copy>
        © 2025 L2E Tecnologia Rodoviária – Todos os direitos reservados
      </Copy>
    </FooterSection>
  );
}
