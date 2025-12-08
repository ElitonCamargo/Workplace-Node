export default {
    user_id: { type: "number", required: true },

    logos: { type: "array", required: false, items: { type: "string" } },

    banners: { type: "array", required: false, items: { type: "string" } },

    name: { type: "string", required: true },

    bio: { type: "string", required: false },

    rating_avg: { type: "number", required: false },

    rating_count: { type: "number", required: false },

    location: { 
        type: "point", 
        required: true 
    },

    state: { type: "string", required: true },
    city: { type: "string", required: true },
    address: { type: "string", required: false },
    contacts: { 
        type: "array", 
        required: false, 
        items: { 
            type: "object", 
            required: true,
            props: { 
                type: { type: "string", required: true },
                value: { type: "string", required: true }
            }
        } 
    }
};
