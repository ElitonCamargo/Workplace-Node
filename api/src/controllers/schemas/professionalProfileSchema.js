export default {
    user_id: { type: 'number', required: true },
    logos: { type: 'array', required: false },
    banners: { type: 'array', required: false },
    name: { type: 'string', required: true },
    bio: { type: 'string', required: false },
    rating_avg: { type: 'number', required: false },
    rating_count: { type: 'number', required: false },
    location: { type: 'object', required: true },
    state: { type: 'string', required: true },
    city: { type: 'string', required: true },
    address: { type: 'string', required: false },
    created_at: { type: 'string', required: false },
    updated_at: { type: 'string', required: false },
    deleted_at: { type: 'string', required: false }
};
