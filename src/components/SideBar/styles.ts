import styled from 'styled-components'

export const Container = styled.aside`
    background: #0f172a;
    border-right: 1px solid #1e293b;
    padding: 40px 20px;

    @media (max-width: 768px) {
        border-right: none;
        border-bottom: 1px solid #1e293b;
        padding: 20px;
    }
`

export const Logo = styled.h2`
    font-size: 28px;

    @media (max-width: 768px) {
        text-align: center;
    }
`