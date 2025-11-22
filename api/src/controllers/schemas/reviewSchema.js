export default {
    reviews_request_id: { type: 'number', required: true },
    professional_profile_id: { type: 'number', required: true },
    reviewer_user_id: { type: 'number', required: false },
    rating: { type: 'number', required: true },
    comment: { type: 'string', required: false },
    created_at: { type: 'string', required: false }
};
