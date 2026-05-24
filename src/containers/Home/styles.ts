import styled from 'styled-components'

export const Container = styled.div`
    display: grid;
    grid-template-columns: 280px 1fr;
    min-height: 100vh;
`

export const Content = styled.div`
    padding: 40px;
`   

export const Title = styled.h1`
    font-size: 42px;
    margin-bottom: 30px;
`

export const List = styled.div`
    display: flex;
    flex-direction: column;
    gap: 20px;
    margin-top: 30px;
`