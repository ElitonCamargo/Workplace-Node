/** Monta token composto para sessão.
 * Formato: id.user_id.token
 * @param {{id:number,user_id:number,token:string}} session
 * @returns {string}
 */
export const buildToken = (session={id:0, user_id:0, token: ''})=>{
    const {id, user_id, token} = session; return `${id}.${user_id}.${token}`;
};

/** Quebra token composto em partes.
 * @param {string} buildToken
 * @returns {{id:string,user_id:string,token:string}}
 */
export const deconstructToken = (buildToken)=>{
    const values = buildToken.split('.');
    return { id: values[0], user_id: values[1], token: values[2] };
};



export const validatePayload = (data, schema, isUpdate = false) => {
        const errors = [];
    
        const validateField = (field, rules, value, path = field) => {
            // Required field
            if (!isUpdate && rules.required && (value === undefined || value === null)) {
                errors.push(`The field "${path}" is required`);
                return;
            }
    
            // If field doesn't exist, skip further validation
            if (value === undefined || value === null) return;
    
            // Main type validation
            switch (rules.type) {
                case "string":
                case "number":
                case "boolean":
                    if (typeof value !== rules.type)
                        errors.push(`The field "${path}" must be of type ${rules.type}`);
                    break;
    
                case "object":
                    if (typeof value !== "object" || Array.isArray(value))
                        errors.push(`The field "${path}" must be an object`);
                    else if (rules.props) {
                        for (const subKey in rules.props) {
                            const subRules = rules.props[subKey];
                            validateField(`${path}.${subKey}`, subRules, value[subKey]);
                        }
                    }
                    break;
    
                case "array":
                    if (!Array.isArray(value)) {
                        errors.push(`The field "${path}" must be an array`);
                        return;
                    }
    
                    // If "items" is defined, validate each array item
                    if (rules.items) {
                        value.forEach((item, idx) => {
                            validateField(
                                `${path}[${idx}]`,
                                rules.items,
                                item
                            );
                        });
                    }
                    break;
    
                case "point":
                    if (
                        typeof value !== "object" ||
                        Array.isArray(value) ||
                        typeof value.x !== "number" ||
                        typeof value.y !== "number"
                    ) {
                        errors.push(`The field "${path}" must be a valid point {x: number, y: number}`);
                    }
                    break;
    
                default:
                    errors.push(`The type "${rules.type}" is not supported for field "${path}"`);
            }
        };
    
        // Main loop
        for (const field in schema) {
            const rules = schema[field];
            const value = data[field];
            validateField(field, rules, value);
        }
    
        return errors;
    }