import { useDispatch } from 'react-redux'

import { removeContact } from '../../store/reducers/contacts'

import type { Contact } from '../../models/Contact'

import {
    Card,
    Info,
    Name,
    DeleteButton,
    EditButton,
    Actions
} from './styles'

interface Props {
    contact: Contact
    setSelectedContact: (contact: Contact) => void
}

function ContactCard({
    contact,
    setSelectedContact
}: Props) {
    const dispatch = useDispatch()

    return (
        <Card>
        <Info>
            <Name>{contact.name}</Name>
            <span>{contact.email}</span>
            <span>{contact.phone}</span>
        </Info>

        <Actions>
            <EditButton
            onClick={() => setSelectedContact(contact)}
            >
            Editar
            </EditButton>

            <DeleteButton
            onClick={() =>
                dispatch(removeContact(contact.id))
            }
            >
            Excluir
            </DeleteButton>
        </Actions>
        </Card>
    )
}

export default ContactCard