import React from "react";
import styled from "styled-components";
import { colors } from "../styles";

const PortfolioSection = styled.section`
  padding: 48px 0;
  background: ${colors.grayLight};
`;

const Projects = styled.div`
  display: flex;
  gap: 36px;
  max-width: 1200px;
  margin: 0 auto;
`;

const ProjectCard = styled.div`
  background: ${colors.white};
  border-radius: 18px;
  box-shadow: 0 2px 10px 0 rgba(51,58,67,0.06);
  padding: 30px;
  flex: 1;
  text-align: left;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
`;

const Img = styled.img`
  width: 100%; border-radius: 10px; margin-bottom: 10px;
  max-height: 180px; object-fit: cover;
`;

export default function Portfolio() {
  return (
    <PortfolioSection id="portfolio">
      <h2 style={{ color: colors.blue, textAlign:"center" }}>Portfólio</h2>
      <Projects>
        <ProjectCard>
          <Img src="/imagens/projetos-ccr.jpg" alt="CCR São Paulo" />
          <h3>CCR São Paulo</h3>
          <p>Pontos monitorados com mais de <b>100 mil veículos/dia</b>. Estudos de tráfego de alta precisão.</p>
          <a href="#" style={{ color: colors.blueLight }}>Baixar Relatório PDF</a>
        </ProjectCard>
        <ProjectCard>
          <Img src="/imagens/bi-carvoeira.jpg" alt="BI Carvoeira" />
          <h3>BI Carvoeira - Florianópolis</h3>
          <p>Estudo completo de fluxo e comportamento viário. Implementação de BI customizado para tomada de decisão.</p>
          <a href="#" style={{ color: colors.blueLight }}>Baixar Relatório PDF</a>
        </ProjectCard>
      </Projects>
    </PortfolioSection>
  );
}
