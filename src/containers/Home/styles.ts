import styled from 'styled-components'

export const Container = styled.div`
    display: grid;
    grid-template-columns: 280px 1fr;
    min-height: 100vh;

    @media (max-width: 768px) {
        grid-template-columns: 1fr;
    }
`

export const Content = styled.div`
    padding: 40px;

    @media (max-width: 768px) {
        padding: 20px;
    }
`

export const Title = styled.h1`
    font-size: 42px;
    margin-bottom: 30px;

    @media (max-width: 768px) {
        font-size: 30px;
    }
`

export const List = styled.div`
    display: flex;
    flex-direction: column;
    gap: 20px;
    margin-top: 30px;
`