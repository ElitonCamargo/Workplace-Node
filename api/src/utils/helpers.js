export const buildToken = (session={id:0, user_id:0, token: ''})=>{
    const {id, user_id, token} = session;
    return `${id}.${user_id}.${token}`;
}

export const deconstructToken = (buildToken)=>{
    const values = buildToken.split('.'); 
    return{
        id: values[0], 
        user_id: values[1], 
        token: values[2]
    }
}
