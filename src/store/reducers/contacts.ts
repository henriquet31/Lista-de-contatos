import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
import type { Contact } from '../../models/Contact'

interface ContactsState {
    items: Contact[]
}

const initialState: ContactsState = {
    items: []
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
        }
    }
    })

    export const {
    addContact,
    removeContact
} = contactsSlice.actions

export default contactsSlice.reducer