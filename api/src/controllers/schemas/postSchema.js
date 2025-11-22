export default {
    professional_profile_id: { type: 'number', required: true },
    title: { type: 'string', required: true },
    description: { type: 'string', required: false },
    price_min: { type: 'number', required: false },
    price_max: { type: 'number', required: false },
    like_count: { type: 'number', required: false },
    dislike_count: { type: 'number', required: false },
    comment_count: { type: 'number', required: false },
    is_active: { type: 'boolean', required: false },
    images: { type: 'object', required: false },
    created_at: { type: 'string', required: false },
    updated_at: { type: 'string', required: false },
    deleted_at: { type: 'string', required: false }
};
