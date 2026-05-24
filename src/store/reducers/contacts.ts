import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
import type { Contact } from '../../models/Contact'

interface ContactsState {
    items: Contact[]
}

const initialState: ContactsState = {
    items: [
        {
        id: '1',
        name: 'Ana Clara',
        email: 'anaclara@gmail.com',
        phone: '(31) 99999-1111'
        },

        {
        id: '2',
        name: 'Carlos Henrique',
        email: 'carlos@gmail.com',
        phone: '(31) 98888-2222'
        },

        {
        id: '3',
        name: 'Mariana Souza',
        email: 'mariana@gmail.com',
        phone: '(31) 97777-3333'
        }
    ]     
}

const contactsSlice = createSlice({
    name: 'contacts',
    initialState,

    reducers: {
        addContact: (state, action: PayloadAction<Contact>) => {
        state.items.push(action.payload)
        },

        removeContact: (state, action: PayloadAction<string>) => {
        state.items = state.items.filter(
            contact => contact.id !== action.payload
        )
        },

        editContact: (state, action: PayloadAction<Contact>) => {
        const index = state.items.findIndex(
            contact => contact.id === action.payload.id
        )

        state.items[index] = action.payload
        }
    }
})

export const {
    addContact,
    removeContact,
    editContact
} = contactsSlice.actions

export default contactsSlice.reducer