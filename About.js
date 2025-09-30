import React from "react";
import styled from "styled-components";
import { colors } from "../styles";

const AboutSection = styled.section`
  min-height: 400px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: ${colors.grayLight};
  padding: 60px 0;
`;

const Content = styled.div`
  max-width: 900px;
  display: flex;
  gap: 50px;
`;

const Text = styled.div`
  flex: 2;
  font-size: 1.1rem;
`;

const ImageBox = styled.div`
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  background: ${colors.blueLight};
  padding: 24px;
  border-radius: 24px;
`;

export default function About() {
  return (
    <AboutSection id="sobre">
      <Content>
        <Text>
          <h2>Sobre a L2E</h2>
          <p>
            A L2E Tecnologia Rodoviária nasceu da junção da expertise técnica com inovação digital, visando entregar os estudos de tráfego mais precisos do mercado. Atuamos em todas as etapas: gravação, coleta, processamento, análise e elaboração de relatórios técnicos evoluídos. Nossa missão é revolucionar o monitoramento de tráfego rodoviário no Brasil!
          </p>
        </Text>
        <ImageBox>
          <img src="/imagens/rodovia-drone.jpg" alt="Logo/Empresa" style={{borderRadius: "18px",maxWidth:"100%",height:"auto"}} />
        </ImageBox>
      </Content>
    </AboutSection>
  );
}
