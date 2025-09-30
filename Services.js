import React from "react";
import styled from "styled-components";
import { colors } from "../styles";

const ServicesSection = styled.section`
  padding: 40px 0 20px 0;
  background: ${colors.white};
`;

const ServiceGrid = styled.div`
  display: flex;
  max-width: 1040px;
  margin: 0 auto;
  gap: 24px;
  justify-content: center;
`;

const Card = styled.div`
  background: ${colors.blue};
  color: ${colors.white};
  border-radius: 16px;
  padding: 36px 20px;
  flex: 1;
  min-width: 140px;
  text-align: center;
  box-shadow: 0 5px 20px 0 rgba(26, 57, 85, 0.07);
  font-size: 1rem;
  transition: transform .2s;
  &:hover { transform: translateY(-5px) scale(1.04); background: ${colors.blueLight}; }
`;

const Icon = styled.div`
  font-size: 2.2rem; margin-bottom: 18px;
`;

export default function Services() {
  const items = [
    { icon:"📹", title:"Gravação de tráfego" },
    { icon:"🧮", title:"Processamento de dados com IA" },
    { icon:"📊", title:"Análise estatística & relatórios" },
    { icon:"🛣️", title:"Consultoria para infraestrutura" },
    { icon:"🚦", title:"Monitoramento em tempo real" }
  ];
  return (
    <ServicesSection id="servicos">
      <h2 style={{ textAlign:'center', color:colors.blue }}>Nossos Serviços</h2>
      <ServiceGrid>
        {items.map((item,i) => (
          <Card key={i}>
            <Icon>{item.icon}</Icon>
            <strong>{item.title}</strong>
          </Card>
        ))}
      </ServiceGrid>
    </ServicesSection>
  );
}
