import { useState } from 'react'

import { useDispatch } from 'react-redux'
import { addContact } from '../../store/reducers/contacts'

import { v4 as uuid } from 'uuid'

import {
    Form,
    InputGroup,
    Input,
    Button
} from './styles'

function ContactForm() {
    const dispatch = useDispatch()

    const [name, setName] = useState('')
    const [email, setEmail] = useState('')
    const [phone, setPhone] = useState('')

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()

    dispatch(addContact({
        id: uuid(),
        name,
        email,
        phone
    }))

    setName('')
    setEmail('')
    setPhone('')
    }

    return (
        <Form onSubmit={handleSubmit}>
        <InputGroup>
            <Input
            type="text"
            placeholder="Nome completo"
            value={name}
            onChange={(e) => setName(e.target.value)}
        />

        <Input
            type="email"
            placeholder="E-mail"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
        />

        <Input
            type="text"
            placeholder="Telefone"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
        />
        </InputGroup>

        <Button type="submit">
            Adicionar contato
        </Button>
    </Form>
    )
}

export default ContactForm