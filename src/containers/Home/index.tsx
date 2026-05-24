import { useSelector } from 'react-redux'

import Sidebar from '../../components/SideBar'
import ContactForm from '../../components/ContactForm'
import ContactCard from '../../components/ContactCard'

import type { RootState } from '../../store'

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

    return (
        <Container>
        <Sidebar />

        <Content>
            <Title>Todos os contatos</Title>

            <ContactForm />

            <List>
            {contacts.map(contact => (
                <ContactCard
                key={contact.id}
                contact={contact}
                />
            ))}
            </List>
        </Content>
        </Container>
    )
}

export default Home