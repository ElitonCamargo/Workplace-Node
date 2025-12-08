import BaseController from './BaseController.js';
import SessionModel from '../models/SessionModel.js';
import SessionCache from '../services/SessionCache.js';
import sessionSchema from './schemas/sessionSchema.js';
import dbPool from '../database/dbPool.js';
import * as responses from '../utils/responses.js';
import { buildToken } from '../utils/helpers.js';
// @typedef {import('../types/external.js').Request} Request
// @typedef {import('../types/external.js').Response} Response
// @typedef {import('../types/domain.js').Session} Session

/** Controller de Sessões (extensão de validade). */
export class SessionController extends BaseController {
    /** @param {MySqlPool} dbPool */
    constructor(dbPool) { super(new SessionModel(dbPool), sessionSchema); }
    /** Estende validade de sessão. Body: { extra_hours }
     * @param {Request} req
     * @param {Response} res
     */
    async extend(req, res) {
        try {
            const { id } = req.params; const { extra_hours } = req.body;
            if (!id || !extra_hours) return responses.error(res, { statusCode: 400, message: 'id and extra_hours are required' });
            const ok = await this.model.extendValidity({ id: Number(id), extra_hours: Number(extra_hours) });
            if (!ok) return responses.error(res, { message: 'Could not extend the session' });
            return responses.success(res, { message: 'Session extended' });
        } catch (error) { return responses.error(res, { message: error.message }); }
    }

    /** Remove todas as sessões de um usuário (param :user_id) */
    /** @param {Request} req @param {Response} res */
    async logout(req, res) {
        try {
            const userId = req.userId;
            const sessionId = req.sessionId;

            if (!userId || !sessionId) return responses.error(res, { statusCode: 400, message: 'user_id and session_id are required' });

            await SessionCache.removeSession(userId, sessionId);
            await this.model.delete(sessionId);
            return responses.success(res, { message: 'Session removed' });            
        } 
        catch (error) 
        { 
            return responses.error(res, { message: error.message }); 
        }
    }

    /** Remove todas as sessões de um usuário  */
    /** @param {Request} req @param {Response} res */
    async logoutAll(req, res) {
        try {
            const userId = req.userId;

            if (!userId) return responses.error(res, { statusCode: 400, message: 'user_id is required' });


           
            const removedCount = await this.model.removeAllFromUser(userId);
            if (removedCount === 0)
                return responses.notFound(res, { message: 'No sessions found for the specified user ID' });
            await SessionCache.removeAllUserSessions(userId);
            return responses.success(res, { message: `${removedCount} sessions removed for user ID ${userId}` });
        } 
        catch (error) 
        { 
            return responses.error(res, { message: error.message }); 
        }
    }

    /**
     * Realiza login retornando token de sessão + dados do usuário.
     * Body: { email, password }
    * @param {Request} req
    * @param {Response} res
     */
    async authenticate(req, res){
        const { email, password } = req.body

        if (!email || typeof email !== 'string' || email.trim() === '') {
            return responses.error(res, { message: 'Email is required.' });
        }

        if (!password || typeof password !== 'string' || password.trim() === '') {
            return responses.error(res, { message: 'Password is required' });
        }

        let _email = email.trim().toLocaleLowerCase();
        let _password = password.trim().toLocaleLowerCase(); 

        const user = await this.model.authenticate(_email, _password);

        if (!user) {
            return responses.notFound(res, { message: 'Invalid email or password' });
        }
        
        const session = await this.model.create({user_id: user.id, validity: 36});
       
        
        if(!session){
            responses.error(res, {message: "Error creating a session"})
        }
        // const token = `${result.id}.${result.user_id}.${result}`;
        const token = buildToken(session) ;
        const validity = session.validity;
        const data = {token,validity,user}

        return responses.success(res, { data: data });

    }

}
export default new SessionController(dbPool);