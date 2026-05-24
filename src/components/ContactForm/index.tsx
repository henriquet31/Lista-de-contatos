/* eslint-disable react-hooks/set-state-in-effect */
import { useEffect, useState } from 'react'

import { useDispatch } from 'react-redux'

import {
    addContact,
    editContact
} from '../../store/reducers/contacts'

import { v4 as uuid } from 'uuid'

import {
    Form,
    InputGroup,
    Input,
    Button
} from './styles'
import type { Contact } from '../../models/Contact'

interface Props {
    selectedContact: Contact | null
    clearSelectedContact: () => void
}

function ContactForm({
    selectedContact,
    clearSelectedContact
}: Props) {
    const dispatch = useDispatch()

    const [id, setId] = useState('')
    const [name, setName] = useState('')
    const [email, setEmail] = useState('')
    const [phone, setPhone] = useState('')

    useEffect(() => {
    if (!selectedContact) return

    setId(() => selectedContact.id)
    setName(() => selectedContact.name)
    setEmail(() => selectedContact.email)
    setPhone(() => selectedContact.phone)
}, [selectedContact])

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()

        if (selectedContact) {
        dispatch(editContact({
            id,
            name,
            email,
            phone
        }))

        clearSelectedContact()
        } else {
        dispatch(addContact({
            id: uuid(),
            name,
            email,
            phone
        }))
        }

    setId('')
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
            {selectedContact
            ? 'Salvar edição'
            : 'Adicionar contato'}
        </Button>
        </Form>
    )
}

export default ContactForm