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
