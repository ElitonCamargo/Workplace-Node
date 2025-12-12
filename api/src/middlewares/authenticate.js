import SessionModel from '../models/SessionModel.js';
import dbPool from '../database/dbPool.js';
import SessionCache from '../services/SessionCache.js';
import { deconstructToken } from '../utils/helpers.js';
import * as responses from '../utils/responses.js'
// @typedef {import('../types/external.js').Request} Request
// @typedef {import('../types/external.js').Response} Response
// @typedef {import('../types/external.js').NextFunction} NextFunction

/**
 * Middleware de autenticação por token Bearer.
 * - Extrai e valida o formato do token.
 * - Verifica sessão em cache; se ausente, consulta banco.
 * - Estende validade (< 60 min) automaticamente.
 * - Define/Injeta `req.userId` para uso posterior.
 * @param {Request} req
 * @param {Response} res
 * @param {NextFunction} next
 */
export default async function authenticate(req, res, next) {
    try {        
        const authorizationHeader = req.headers['authorization'];
        
        if (!authorizationHeader) {
            return responses.error(res,{statusCode: 498, message:"Authentication token not provided."});            
        }
        
        const [bearer, token] = authorizationHeader.split(' ');
        
        if (bearer !== 'Bearer' || !token) {
            return responses.error(res,{statusCode: 498, message:"Invalid token format"});            
        }
      
        const tokenAttrib = deconstructToken(token);
        
        // let user_session = await SessionCache.findSession(tokenAttrib.user_id, tokenAttrib.id, tokenAttrib.token);

        // if(user_session){
        //     // console.log("Session found in cache:");     
        //     req.userId = tokenAttrib.user_id;
        //     req.sessionId = tokenAttrib.id;
        //     next();
        //     return;
        // }
        
        // Buscar a sessão no banco de dados ************************************************************
        // console.log("Fetching session from DB...");
        let user_session = await (new SessionModel(dbPool)).findSession(tokenAttrib);
        console.log(user_session);

        if(!user_session){
            return responses.error(res,{statusCode:498, message:'Invalid authentication token.'});
        }
        
        if(user_session.validity < new Date()){
            return responses.error(res,{statusCode:498, message:'Authentication token expired.'});
        } 

        const now = new Date();
        const expirionTime = (user_session.validity.getTime() - now.getTime())/60000;
        if(expirionTime < 60){
            const exV = await (new SessionModel(dbPool)).extendValidity({id:tokenAttrib.id, extra_hours: 24})
            if(exV) console.log("Token Extendico for another 24 hours for session ID. "+tokenAttrib.id);
        }

        SessionCache.addSession(tokenAttrib.id, tokenAttrib.user_id, tokenAttrib.token);
        req.userId = tokenAttrib.user_id;
        req.sessionId = tokenAttrib.id;
        next();
        return;
               
    } catch (error) {
        return responses.error(res,{statusCode:500,message:`Internal server error: ${error}`})        
    }
};
