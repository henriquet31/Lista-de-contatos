import { useDispatch } from 'react-redux'

import { removeContact } from '../../store/reducers/contacts'

import type { Contact } from '../../models/Contact'

import {
    Card,
    Info,
    Name,
    DeleteButton
} from './styles'

interface Props {
    contact: Contact
}

function ContactCard({ contact }: Props) {
    const dispatch = useDispatch()

    return (
        <Card>
        <Info>
            <Name>{contact.name}</Name>
            <span>{contact.email}</span>
            <span>{contact.phone}</span>
        </Info>

        <DeleteButton
            onClick={() =>
            dispatch(removeContact(contact.id))
            }
        >
            Excluir
        </DeleteButton>
        </Card>
    )
}

export default ContactCard