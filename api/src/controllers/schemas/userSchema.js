export default {
    name: { type: 'string', required: true },
    email: { type: 'string', required: true },
    password: { type: 'string', required: true },
    avatar: { type: 'string', required: false },
    whatsapp: { type: 'string', required: false },
    more_contacts: { type: 'object', required: false },
    validated: { type: 'boolean', required: false }
}
