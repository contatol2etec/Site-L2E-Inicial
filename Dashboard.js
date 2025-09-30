import React from "react";
import styled from "styled-components";
import { colors } from "../styles";

const DashboardSection = styled.section`
  padding: 48px 0 36px 0;
  background: ${colors.white};
`;

const Panel = styled.div`
  display: flex;
  max-width: 900px;
  margin: 0 auto;
  gap: 34px;
  justify-content: center;
`;

const DataWidget = styled.div`
  background: ${colors.blueLight};
  color: ${colors.white};
  padding: 32px 18px;
  flex: 1;
  border-radius: 14px;
  text-align: center;
  font-size: 1.4rem;
`;

export default function Dashboard() {
  return (
    <DashboardSection>
      <h2 style={{ textAlign:"center", color:colors.blue }}>Dados em Tempo Real</h2>
      <Panel>
        <DataWidget>
          <strong>Veículos monitorados hoje:</strong><br />127.500
        </DataWidget>
        <DataWidget>
          <strong>Média hora pico:</strong><br /> 5200 veículos/h
        </DataWidget>
        <DataWidget>
          <strong>Tendência de crescimento:</strong><br /> +3,4% mês
        </DataWidget>
      </Panel>
    </DashboardSection>
  );
}
