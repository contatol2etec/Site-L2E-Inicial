import styled, { createGlobalStyle } from "styled-components";

export const colors = {
  blue: "#1A3955",
  blueLight: "#3291D6",
  grayDark: "#333A43",
  grayLight: "#A3B6CA",
  white: "#FFF"
};

export const GlobalStyle = createGlobalStyle`
  body {
    margin: 0;
    font-family: 'Inter', Arial, sans-serif;
    background: ${colors.grayLight};
    color: ${colors.grayDark};
  }
  a { text-decoration: none; }
`;

export const SiteWrapper = styled.div`
  background: ${colors.white};
`;
