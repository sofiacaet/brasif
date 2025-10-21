import styled from 'styled-components';

import logo_brasif from '../../images/logo_brasif.png';

export const Container = styled.div`
    
    background-image: url( ${logo_brasif} );
    background-repeat: no-repeat;
    background-size: cover;
    background-position: center;

    @media (max-width: 800px) {
        display: none;
    }
`