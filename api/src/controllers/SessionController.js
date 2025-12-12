import SessionModel from "../models/SessionModel.js";
import dbPool from "../database/dbPool.js";
import * as responses from "../utils/responses.js"; // Importa o módulo de respostas padrão
import { buildToken } from "../utils/helpers.js";

const sessionModel = new SessionModel(dbPool);

