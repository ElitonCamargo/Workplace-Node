export default {
    post_id: { type: 'number', required: true },
    user_id: { type: 'number', required: true },
    comment: { type: 'string', required: true },
    status: { type: 'string', required: false },
    created_at: { type: 'string', required: false },
    updated_at: { type: 'string', required: false },
    deleted_at: { type: 'string', required: false }
};
