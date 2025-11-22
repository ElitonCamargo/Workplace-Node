export default {
    user_id: { type: 'number', required: true },
    bio: { type: 'string', required: false },
    rating_avg: { type: 'number', required: false },
    rating_count: { type: 'number', required: false },
    city: { type: 'string', required: false },
    state: { type: 'string', required: false },
    location: { type: 'object', required: true },
    created_at: { type: 'string', required: false },
    updated_at: { type: 'string', required: false },
    deleted_at: { type: 'string', required: false }
};
