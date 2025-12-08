/**
 * Tipos de domínio da aplicação (JSDoc typedefs) para reutilização em Models e Controllers.
 * Este arquivo não exporta lógica, apenas documentação. Pode ser referenciado via @typedef.
 */

/** @typedef {Object} User
 * @property {number} id
 * @property {string|null} name
 * @property {string|null} email
 * @property {string|null} password
 * @property {string|null} avatar
 * @property {string|null} whatsapp
 * @property {Object|null} more_contacts
 * @property {boolean} validated
 * @property {string|null} created_at
 * @property {string|null} updated_at
 * @property {string|null} deleted_at
 */

/** @typedef {Object} Category
 * @property {number} id
 * @property {string} name
 * @property {number} frequency
 * @property {string|null} created_at
 * @property {string|null} updated_at
 */

/** @typedef {Object} ProfessionalProfile
 * @property {number} id
 * @property {number} user_id
 * @property {string|null} bio
 * @property {number} rating_avg
 * @property {number} rating_count
 * @property {string|null} city
 * @property {string|null} state
 * @property {Object} location
 * @property {Array<{type:string,value:string}>|null} contacts
 * @property {string|null} created_at
 * @property {string|null} updated_at
 * @property {string|null} deleted_at
 */

/** @typedef {Object} Post
 * @property {number} id
 * @property {number} professional_profile_id
 * @property {string} title
 * @property {string|null} description
 * @property {number|null} price_min
 * @property {number|null} price_max
 * @property {number} like_count
 * @property {number} dislike_count
 * @property {number} comment_count
 * @property {boolean} is_active
 * @property {Object|null} images
 * @property {string|null} created_at
 * @property {string|null} updated_at
 * @property {string|null} deleted_at
 */

/** @typedef {Object} CommentPost
 * @property {number} id
 * @property {number} post_id
 * @property {number} user_id
 * @property {string} comment
 * @property {string} status
 * @property {string|null} created_at
 * @property {string|null} updated_at
 * @property {string|null} deleted_at
 */

/** @typedef {Object} Review
 * @property {number} id
 * @property {number} reviews_request_id
 * @property {number} professional_profile_id
 * @property {number|null} reviewer_user_id
 * @property {number} rating
 * @property {string|null} comment
 * @property {string|null} created_at
 */

/** @typedef {Object} Session
 * @property {number} id
 * @property {number} user_id
 * @property {string|null} token
 * @property {string|null} validity
 * @property {string|null} createdAt
 * @property {string|null} updatedAt
 */

/** @typedef {Object} ReviewRequest
 * @property {number} id
 * @property {number} professional_profile_id
 * @property {number|null} reviewer_user_id
 * @property {string} token
 * @property {string|null} issued_to_whatsapp
 * @property {string|null} created_at
 */

/** @typedef {Object} PostCategory
 * @property {number} id
 * @property {number} post_id
 * @property {number} category_id
 */

/** @typedef {Object} LikePost
 * @property {number} id
 * @property {number} post_id
 * @property {number} user_id
 * @property {('like'|'dislike')} feedback
 * @property {string|null} created_at
 */

/** @typedef {Object} FavoriteProfile
 * @property {number} id
 * @property {number} user_id
 * @property {number} professional_profile_id
 * @property {string|null} created_at
 */