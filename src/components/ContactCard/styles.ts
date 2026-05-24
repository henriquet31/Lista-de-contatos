import styled from 'styled-components'

export const Card = styled.div`
    background: #0f172a;

    border: 1px solid #1e293b;

    padding: 20px;
    border-radius: 16px;

    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 20px;

    @media (max-width: 768px) {
        flex-direction: column;
        align-items: flex-start;
    }
`

export const Info = styled.div`
    display: flex;
    flex-direction: column;
    gap: 8px;
`

export const Name = styled.h2`
    font-size: 22px;
`

export const Actions = styled.div`
    display: flex;
    gap: 12px;

    @media (max-width: 768px) {
        width: 100%;

        button {
        flex: 1;
        }
    }
`

export const EditButton = styled.button`
    background: #3b82f6;

    color: white;

    padding: 12px 18px;
    border-radius: 10px;
`

export const DeleteButton = styled.button`
    background: #ef4444;

    color: white;

    padding: 12px 18px;
    border-radius: 10px;
`