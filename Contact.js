import React from "react";
import styled from "styled-components";
import { colors } from "../styles";

const ContactSection = styled.section`
  padding: 60px 0 40px 0;
  background: ${colors.grayLight};
`;

const Flex = styled.div`
  display: flex; gap: 50px; max-width: 950px; margin: 0 auto;
`;

const Form = styled.form`
  flex: 2;
  display: flex; flex-direction: column; gap: 18px;
  background: ${colors.white}; padding: 28px; border-radius: 20px;
  min-width: 300px;
`;

const Field = styled.input`
  padding: 12px; outline: none; border: 1px solid ${colors.blueLight}; border-radius: 8px; font-size: 1rem;
`;

const TextArea = styled.textarea`
  padding: 12px; outline: none; border: 1px solid ${colors.blueLight}; border-radius: 8px; font-size: 1rem; min-height: 80px;
`;

const SubmitBtn = styled.button`
  background: ${colors.blueLight}; color: ${colors.white};
  border: none; padding: 12px 26px; border-radius: 8px; font-weight: bold; cursor: pointer;
  &:hover { background:${colors.blue}; }
`;

const InfoBox = styled.div`
  flex: 1; background: ${colors.blue}; color: ${colors.white}; border-radius: 18px; padding:24px;
  display: flex; flex-direction: column; gap:12px; justify-content:center; min-width:260px;
`;

export default function Contact() {
  return (
    <ContactSection id="contato">
      <h2 style={{ color: colors.blue, textAlign:"center" }}>Fale Conosco</h2>
      <Flex>
        <Form onSubmit={e => e.preventDefault()}>
          <Field placeholder="Seu nome" required />
          <Field type="email" placeholder="Seu email" required />
          <TextArea placeholder="Mensagem ou solicitação" required />
          <SubmitBtn>Enviar Mensagem</SubmitBtn>
        </Form>
        <InfoBox>
          <div>📧 Email: <b>l2etec@gmail.com</b></div>
          <div>📱 WhatsApp: <b>48 99932-4253</b></div>
          <div><a href="https://wa.me/5548999324253" target="_blank" rel="noopener noreferrer" style={{color:colors.white, textDecoration:"underline"}}>Enviar WhatsApp</a></div>
        </InfoBox>
      </Flex>
    </ContactSection>
  );
}
