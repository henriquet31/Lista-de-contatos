import { useState } from 'react'

import { useSelector } from 'react-redux'

import Sidebar from '../../components/SideBar'
import ContactForm from '../../components/ContactForm'
import ContactCard from '../../components/ContactCard'

import type { RootState } from '../../store'

import type { Contact } from '../../models/Contact'

import {
    Container,
    Content,
    Title,
    List
} from './styles'

function Home() {
    const contacts = useSelector(
        (state: RootState) => state.contacts.items
    )

    const [selectedContact, setSelectedContact] =
        useState<Contact | null>(null)

    const clearSelectedContact = () => {
        setSelectedContact(null)
    }

    return (
        <Container>
        <Sidebar />

        <Content>
            <Title>Todos os contatos</Title>

            <ContactForm
            selectedContact={selectedContact}
            clearSelectedContact={clearSelectedContact}
            />

            <List>
            {contacts.map(contact => (
                <ContactCard
                key={contact.id}
                contact={contact}
                setSelectedContact={setSelectedContact}
                />
            ))}
            </List>
        </Content>
        </Container>
    )
}

export default Home