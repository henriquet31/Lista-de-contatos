import styled from 'styled-components'

export const Form = styled.form`
  background: #0f172a;
  border: 1px solid #1e293b;

  padding: 24px;
  border-radius: 16px;

  display: flex;
  flex-direction: column;
  gap: 16px;
`

export const InputGroup = styled.div`
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 16px;
`

export const Input = styled.input`
    background: #020617;
    border: 1px solid #1e293b;

    padding: 14px;
    border-radius: 12px;

    color: white;
`

export const Button = styled.button`
    background: #3b82f6;

    color: white;
    padding: 14px;

    border-radius: 12px;

    font-weight: bold;
`